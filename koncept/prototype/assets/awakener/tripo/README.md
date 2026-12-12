# Animyth · Garderobe

Alle GLB-filer er eksporter fra Tripo Studio. Kun Tripo må bruges til nye modeller og modeldele. Tabellen viser en helfigur og tre buster med faste dragter. Hver figur kræver nøjagtigt match på portræt og dragt. Andre kombinationer viser den valgte kortillustration.

| Eksport | Reference i assets/awakener/ready | Dragt |
|---|---|---|
| riverfinder-hero.glb | tan-curly-chestnut-grove-mossum-o-dragonscale.webp | Dragonscale |
| riverfinder-dragonscale.glb | (tidligere buste, bruges ikke længere) | Dragonscale |
| riverfinder-grove.glb | tan-curly-chestnut-grove-mossum.webp | Leaf Cloak |
| moonsong-veil.glb | beige-long-silver-veil-rillik.webp | Star Cloak |

Lumen-brochen i lumen-brooch.glb er et separat smykke. I direkte 3D finder viseren kappens overflade med en stråle og placerer smykket der. Det valgte mærke tegnes hen over smykket. På let visning vises mærket uden ekstra GLB. Relikvierne fra smedjen er illustrationer.

## Riverfinder som helt

riverfinder-hero.glb er standardvisningen af Dragonscale. Den er lavet i Tripo HD v3.5 med detaljeret geometri og 4K-tekstur ud fra en ren A-positur fra nano banana. Derefter er den skåret ned i Blender til 89.000 trekanter og 2K-tekstur og pakket med tools/compress-models.mjs. Den står på piedestalen (pedestal.webp). Modellen er ét stykke, så dele kan ikke skiftes på den. Knappen "Try pieces" skifter til den delte helfigur nedenfor.

Medaljonerne for kappe, armbeskyttere, bælte og støvler bruger garments.webp. Arket har fire kolonner og to rækker: Dragon øverst og Steel nederst.

## Riverfinder i helfigur

Riverfinder med Mossum i Dragonscale har også en helfigur. Den er lavet i Tripo ud fra en helkropsreference til det samme kort. Tripo har opdelt modellen og pakket to materialesæt, riverfinder-ruby.glb og riverfinder-silver.glb. De har samme form og opdeling. I viseren samles de 100 dele i fem grupper for at holde antallet af tegnekald nede. Brochen tegnes separat. Ændrer man eksporten, skal man kontrollere delnumrene i site/wardrobe.mjs og sikre, at de to eksporter stadig passer sammen.

I “Try pieces” kan spilleren vælge Dragon eller Steel på alle fire pladser. Kappen har desuden Leaf Cloak (riverfinder-leaf.glb), og armbeskytterne har Shield (riverfinder-shield.glb). De to ekstra dele er selvstændige modeller fra Tripo. De erstatter den tilsvarende del af basisfiguren. Det giver 3 × 3 × 2 × 2 = 36 kombinationer. Det malede kort beholder sin illustration.

“Greet” bruger skelettet fra Tripos riggede eksport. tools/wardrobe-bind.mjs overfører vægtene til den opdelte figur i riverfinder-bind.bin. “Inspect” henter først de detaljerede UV-koordinater og 2K-teksturen i riverfinder-detail.bin ved zoom. tools/wardrobe-detail.mjs udtrækker dem fra Tripos teksturerede eksport. Gendan begge filer ved ændringer i geometrien. Kontrollér både animation med nyt udstyr og stillestående visning ved reduceret bevægelse.

## Kontrollér en ændring

Kør kommandoerne fra koncept/prototype med Node, Playwright og Chromium. Start spillet og hjemmesiden i to terminaler.

    python3 -m http.server 18854 --bind 127.0.0.1
    python3 -m http.server 18855 --bind 127.0.0.1 --directory site

Efter ændring af en Tripo-eksport eller belysningen i garderoben skal kameraarkene gendannes med den opdaterede visning. Kommandoen skriver de tre WebP-filer med 24 vinkler pr. figur.

    node tools/wardrobe-views.mjs http://127.0.0.1:18855/

Kontrollér derefter visning, udstyr, navigation, lagring og fallback.

    node tools/guide-wardrobe-check.mjs http://127.0.0.1:18854/
    node tools/studio-check.mjs http://127.0.0.1:18854/ http://127.0.0.1:18855/
    node tools/wardrobe-catalogue-check.mjs http://127.0.0.1:18855/

Sammenlign med kortene forfra, i trekvartprofil, fra siden og bagfra. Prøv især en langsom forbindelse, mistet grafik, et hurtigt dragtskift samt gentagne åbninger og lukninger. Kør også på fysiske telefoner før udgivelse.
