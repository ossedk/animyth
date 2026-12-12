# Animyth · Garderobe

Alle fire GLB-filer er eksporter fra Tripo Studio. Kun Tripo må bruges til nye modeller og modeldele. De tre figurer er buster med en bestemt dragt. Hver figur kræver nøjagtigt match på portræt og dragt. Andre kombinationer viser den valgte kortillustration.

| Eksport | Reference i assets/awakener/ready | Dragt |
|---|---|---|
| riverfinder-dragonscale.glb | tan-curly-chestnut-grove-mossum-o-dragonscale.webp | Dragonscale |
| riverfinder-grove.glb | tan-curly-chestnut-grove-mossum.webp | Leaf Cloak |
| moonsong-veil.glb | beige-long-silver-veil-rillik.webp | Star Cloak |

Lumen-brochen i lumen-brooch.glb er et separat smykke. I direkte 3D finder viseren kappens overflade med en stråle og placerer smykket der. Det valgte mærke tegnes hen over smykket. På let visning vises mærket uden ekstra GLB. Relikvierne fra smedjen er illustrationer.

## Kontrollér en ændring

Kør kommandoerne fra koncept/prototype med Node, Playwright og Chromium. Start spillet og hjemmesiden i to terminaler.

    python3 -m http.server 18854 --bind 127.0.0.1
    python3 -m http.server 18855 --bind 127.0.0.1 --directory site

Efter ændring af en Tripo-eksport eller belysningen i garderoben skal kameraarkene gendannes med den opdaterede visning. Kommandoen skriver de tre WebP-filer med 24 vinkler pr. figur.

    node tools/wardrobe-views.mjs http://127.0.0.1:18855/

Kontrollér derefter visning, udstyr, navigation, lagring og fallback.

    node tools/studio-check.mjs http://127.0.0.1:18854/ http://127.0.0.1:18855/
    node tools/wardrobe-catalogue-check.mjs http://127.0.0.1:18855/

Sammenlign med kortene forfra, i trekvartprofil, fra siden og bagfra. Prøv især en langsom forbindelse, mistet grafik, et hurtigt dragtskift samt gentagne åbninger og lukninger. Kør også på fysiske telefoner før udgivelse.
