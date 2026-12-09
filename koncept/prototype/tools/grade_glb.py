#!/usr/bin/env python3
"""Deepens or lifts the colour of a model by regrading its base-colour textures.
   python3 tools/grade_glb.py in.glb out.glb <brightness%> <saturation%>
Only the colour pictures change; shape, skeleton, motions and the other maps are kept byte for byte."""
import json, struct, subprocess, sys, tempfile, os

src, dst, bright, sat = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
data = open(src, 'rb').read()
assert data[:4] == b'glTF'
jlen = struct.unpack('<I', data[12:16])[0]
doc = json.loads(data[20:20 + jlen])
bstart = 20 + jlen + 8
blob = data[bstart:bstart + struct.unpack('<I', data[20 + jlen:24 + jlen])[0]]

def source(tex):
    ext = tex.get('extensions', {})
    for key in ('EXT_texture_webp', 'KHR_texture_basisu'):
        if key in ext: return ext[key]['source']
    return tex['source']
images = {source(doc['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']])
          for m in doc.get('materials', []) if 'baseColorTexture' in m.get('pbrMetallicRoughness', {})}
views = doc['bufferViews']
chunks = [blob[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in views]
for index in images:
    image = doc['images'][index]
    kind = image.get('mimeType', 'image/png').split('/')[1]
    with tempfile.TemporaryDirectory() as tmp:
        a, b = os.path.join(tmp, 'a.' + kind), os.path.join(tmp, 'b.' + kind)
        open(a, 'wb').write(chunks[image['bufferView']])
        subprocess.run(['magick', a, '-modulate', f'{bright},{sat},100', '-quality', '92', b], check=True)
        chunks[image['bufferView']] = open(b, 'rb').read()
out, offset = bytearray(), 0
for view, chunk in zip(views, chunks):
    pad = (-len(out)) % 4; out += b'\0' * pad
    view['byteOffset'] = len(out); view['byteLength'] = len(chunk); out += chunk
out += b'\0' * ((-len(out)) % 4)
doc['buffers'][0]['byteLength'] = len(out)
text = json.dumps(doc, separators=(',', ':')).encode(); text += b' ' * ((-len(text)) % 4)
body = struct.pack('<II', len(text), 0x4E4F534A) + text + struct.pack('<II', len(out), 0x004E4942) + bytes(out)
open(dst, 'wb').write(b'glTF' + struct.pack('<II', 2, 12 + len(body)) + body)
print(os.path.basename(dst), 'graded', len(images), 'picture(s)')
