# Animyth · Garderobe

Alle GLB-filer er eksporter fra Tripo Studio. Kun Tripo må bruges til nye modeller og modeldele.

## Heltene

Alle 18 Awakenere står som helfigur i deres eget riges dragt: hero-<portræt>.glb, hvor portrættet er navnet i assets/awakener/ready. Riverfinder har også Dragonscale: hero-tan-curly-chestnut-grove-mossum-o-dragonscale.glb. Andre kombinationer af portræt og dragt viser den malede kortillustration. Listen over figurer står i `figures` i site/studio.js.

Hver helt er lavet sådan:

1. En ren A-positur fra nano banana ud fra kortets portræt.
2. Tripo HD v3.5 med detaljeret geometri og 4K-tekstur.
3. Tripo-opdeling (balanced) af samme model. Den bruges kun som etiketter, fordi dens teksturer er for grove.
4. I Blender får hver trekant i den skarpe original rollen fra den nærmeste del. Fladerne samles i fem net: slot_fixed, slot_cape, slot_cuffs, slot_belt og slot_boots. Hætter regnes med til kappen, og frakkens forside forbliver fast tøj.
5. Tripo rigger originalen (biped) og lægger to forudindstillede bevægelser på skelettet: idle (løkke) og bow. Den riggede eksport har samme geometri som originalen, så opdelingen kører direkte på den, og animationerne følger med.
6. Modellen skæres ned til omkring 90.000 trekanter og 2K-tekstur og pakkes med tools/compress-models.mjs.

Kontrollér altid opdelingen forfra og bagfra, før en ny helt tages i brug. Hætte-kapper og frakker, der går ud over ærmerne, skal ofte have bælte- og håndhøjde eller delnumre angivet manuelt.

## Dele og finish

Kappe, armbeskyttere, bælte og støvler kan hver skifte mellem dragtens egen finish og Steel, hvilket giver 16 kombinationer pr. helt. Steel er en metal-shader oven på Tripo-teksturen, så formen er den samme. Portrættet på det malede kort ændres ikke.

Alle helte kan også bære Leaf Cloak (leaf-cloak.glb) på kappens plads og Shield (shield-bracer.glb) på armbeskytternes plads. De er selvstændige Tripo-modeller. Viseren måler helten i hvilestilling og tilpasser dem: kappen fra nakke til kappens kant, og en armbeskytter fra håndled til albue på hver arm. Derefter hænges de på skelettet (Spine02 og hver Forearm-knogle), så de følger bevægelsen. Den tilsvarende egen del skjules. Det giver 3 × 3 × 2 × 2 = 36 kombinationer pr. helt.

Heltene trækker vejret i idle-løkken som legenderne i kamp. “Greet” spiller bow én gang og glider tilbage til idle. Ved reduceret bevægelse står figuren stille, og Greet er skjult. “Inspect” zoomer ind på ansigtet. Kontrollér både bevægelse med nyt udstyr og stillestående visning.

Medaljonerne bruger garments.webp. Arket har fire kolonner (kappe, armbeskyttere, bælte, støvler) og otte rækker: Dragon, Steel, Ember, Tide, Leaf, Star, Shield og Sun.

Awakener-kortet bag på kappen tegnes af heroCrest i site/wardrobe-finish.mjs mellem skulderbladene, også i Steel. Lumen-brochen i lumen-brooch.glb er et separat smykke. Viseren finder kappens overflade med en stråle og placerer smykket der. Det valgte mærke tegnes hen over smykket. Relikvierne fra smedjen er illustrationer.

Figuren står på piedestalen (pedestal.webp). Hvor meget plads stenen har under fødderne, styres af --floor i site/studio.css. På telefon er værdien størst, så hele stenen kan ses.

## Let visning

Android starter med vinkelark: hero-<portræt>-views.webp med 24 vinkler. Fuld 3D hentes kun ved aktivt valg.

## Kontrollér en ændring

Kør kommandoerne fra koncept/prototype med Node, Playwright og Chromium. Start spillet og hjemmesiden i to terminaler.

    python3 -m http.server 18854 --bind 127.0.0.1
    python3 -m http.server 18855 --bind 127.0.0.1 --directory site

Efter ændring af en Tripo-eksport eller belysningen i garderoben skal kameraarkene gendannes med den opdaterede visning. Kommandoen skriver et ark for hver hero-*.glb. Skriv navne efter adressen for kun at lave nogle af dem.

    node tools/wardrobe-views.mjs http://127.0.0.1:18855/

Kontrollér derefter visning, udstyr, navigation, lagring og fallback.

    node tools/guide-wardrobe-check.mjs http://127.0.0.1:18854/
    node tools/studio-check.mjs http://127.0.0.1:18854/ http://127.0.0.1:18855/
    node tools/wardrobe-catalogue-check.mjs http://127.0.0.1:18855/

Sammenlign med kortene forfra, i trekvartprofil, fra siden og bagfra. Prøv især en langsom forbindelse, mistet grafik, et hurtigt dragtskift samt gentagne åbninger og lukninger. Kør også på fysiske telefoner før udgivelse.
