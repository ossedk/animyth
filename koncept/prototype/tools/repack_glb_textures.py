#!/usr/bin/env python3
"""Re-encode the PNG textures inside .glb files as high-quality WebP, in place.

    python3 tools/repack_glb_textures.py assets/a.glb assets/b.glb

Resolution is untouched and geometry is not changed. The original file is kept under
assets/generated/glb-original/ the first time a file is repacked. Needs ImageMagick (`magick`).
"""
import json, os, shutil, struct, subprocess, sys, tempfile

QUALITY = '93'

def repack(path):
    data = open(path, 'rb').read()
    magic, version, _ = struct.unpack('<III', data[:12])
    assert magic == 0x46546C67 and version == 2, path
    json_len = struct.unpack('<I', data[12:16])[0]
    doc = json.loads(data[20:20 + json_len])
    bin_start = 20 + json_len + 8
    blob = data[bin_start:bin_start + struct.unpack('<I', data[20 + json_len:24 + json_len])[0]]
    swapped = {}
    for index, image in enumerate(doc.get('images', [])):
        if image.get('mimeType') != 'image/png' or 'bufferView' not in image: continue
        view = doc['bufferViews'][image['bufferView']]
        start = view.get('byteOffset', 0)
        with tempfile.TemporaryDirectory() as tmp:
            src, out = os.path.join(tmp, 'in.png'), os.path.join(tmp, 'out.webp')
            open(src, 'wb').write(blob[start:start + view['byteLength']])
            subprocess.run(['magick', src, '-quality', QUALITY, '-define', 'webp:method=6', '-define', 'webp:exact=true', out], check=True)
            fresh = open(out, 'rb').read()
        if len(fresh) >= view['byteLength'] * .9: continue
        swapped[image['bufferView']] = fresh
        image['mimeType'] = 'image/webp'
        for texture in doc.get('textures', []):
            if texture.get('source') == index:
                texture.setdefault('extensions', {})['EXT_texture_webp'] = {'source': index}
    if not swapped: return None
    used = doc.setdefault('extensionsUsed', [])
    if 'EXT_texture_webp' not in used: used.append('EXT_texture_webp')
    # Rebuild the binary chunk view by view so every offset stays right.
    out = bytearray()
    for index, view in enumerate(doc['bufferViews']):
        start = view.get('byteOffset', 0)
        chunk = swapped.get(index, blob[start:start + view['byteLength']])
        while len(out) % 4: out.append(0)
        view['byteOffset'] = len(out)
        view['byteLength'] = len(chunk)
        out += chunk
    while len(out) % 4: out.append(0)
    doc['buffers'][0]['byteLength'] = len(out)
    text = json.dumps(doc, separators=(',', ':')).encode()
    text += b' ' * (-len(text) % 4)
    keep = os.path.join(os.path.dirname(path), 'generated', 'glb-original')
    os.makedirs(keep, exist_ok=True)
    if not os.path.exists(os.path.join(keep, os.path.basename(path))): shutil.copy2(path, keep)
    body = struct.pack('<I', len(text)) + b'JSON' + text + struct.pack('<I', len(out)) + b'BIN\x00' + bytes(out)
    open(path, 'wb').write(struct.pack('<III', 0x46546C67, 2, 12 + len(body)) + body)
    return len(data), 12 + len(body)

for path in sys.argv[1:]:
    result = repack(path)
    print(path, 'unchanged' if not result else f'{result[0] / 1e6:.2f} MB -> {result[1] / 1e6:.2f} MB')
