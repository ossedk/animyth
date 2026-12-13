# Animyth · Garderobe

Alle GLB-filer er eksporter fra Tripo Studio. Kun Tripo må bruges til nye modeller og modeldele.

## Heltene

Alle 18 Awakenere står som helfigur i deres eget riges dragt: hero-<portræt>.glb, hvor portrættet er navnet i assets/awakener/ready. Riverfinder har også Dragonscale: hero-tan-curly-chestnut-grove-mossum-o-dragonscale.glb. Andre kombinationer af portræt og dragt viser den malede kortillustration. Listen over figurer står i `figures` i site/studio.js.

Hver helt er lavet sådan:

1. En ren A-positur fra nano banana ud fra kortets portræt.
2. Tripo HD v3.5 med detaljeret geometri og 4K-tekstur.
3. Tripo rigger originalen (biped) og lægger to forudindstillede bevægelser på skelettet: idle (løkke) og bow.
4. tools/wardrobe-slots.mjs læser den riggede eksport og laver heltens fil. Figuren forbliver ét sammenhængende net med navnet hero. Intet skæres ud, så der kan ikke opstå revner mellem delene. Hvert punkt får i stedet attributten _SLOTS med sin andel af kappe, armbeskyttere, bælte og støvler. Grænserne findes med et snit, der følger farveskift i teksturen, med den forrige fil som udgangspunkt. Hætter regnes med til kappen, og frakkens forside forbliver fast tøj.
5. Samme værktøj reparerer skelettets vægte: stof, der blot hang ved en hånd i hvilestillingen, slippes fra hånd og underarm, så det ikke rives med, når armene bevæger sig.
6. Modellen forenkles én gang til omkring 100.000 trekanter med 2K-tekstur og pakkes med tools/compress-models.mjs.

    node tools/wardrobe-slots.mjs <mappe med Tripo-eksporter> --previous=<mappe med de forrige heltefiler>/ [del af et heltenavn…]
    node tools/compress-models.mjs assets/awakener/tripo/hero-*.glb

Særlige hensyn pr. helt står i tools/wardrobe-slots.json. De vigtigste: grow (hvilke knogler kappen må vokse hen over, "^$" slår det fra, når hår eller tørklæde ellers ryger med), outer (kun det yderste stof bag kroppen), wrap og wrapLow (hvor langt kappen må nå rundt om kroppen), trust (hvor meget snittet skal holde fast i udgangspunktet), cuffWidth (stof ved håndleddet tilbage til kappen), capeOff (kappen slippes helt fra de nævnte knogler) og pins (en kugle, der altid eller aldrig hører til en del).

Kontrollér altid en ny eller ændret helt hele vejen rundt i tre tilstande: alt i Steel, Leaf Cloak med Shield i ro, og Leaf Cloak med Shield midt i bow. Steel viser præcis, hvad hver del omfatter. Se efter hår eller ansigt i Steel, stumper af egen kappe uden for Leaf Cloak og flader, der trækkes ud ved hænderne.

## Dele og finish

Kappe, armbeskyttere, bælte og støvler kan hver skifte mellem dragtens egen finish og Steel, hvilket giver 16 kombinationer pr. helt. Steel er en metal-shader oven på Tripo-teksturen, så formen er den samme. Steel tegnes som et ekstra gennemløb af samme net, hvor shaderen vælger punkter ud fra _SLOTS. Portrættet på det malede kort ændres ikke.

Alle helte kan også bære Leaf Cloak (leaf-cloak.glb) på kappens plads og Shield (shield-bracer.glb) på armbeskytternes plads. De er selvstændige Tripo-modeller, og viseren former dem efter helten. Kappen lægges præcis dér, hvor heltens egen kappe hænger: begge læses som en afstand fra rygsøjlen over højde og vinkel, kappens egne blade og folder bevares ovenpå, og den går uden om armene. Den låner skelettets vægte fra det nærmeste punkt på egen kappe, så den svajer og bukker som den. Armbeskytterne vikles om underarmen fra håndled til albue og følger Forearm-knoglen. Den egne kappe skjules, og de egne armbeskyttere trækkes ind under de nye. Det giver 3 × 3 × 2 × 2 = 36 kombinationer pr. helt.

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

Kontrollen i guiden forventer 2 til 8 tegnekald for en figur helt i Steel: ét net tegnet to gange plus smykket.

Kontrollér derefter visning, udstyr, navigation, lagring og fallback.

    node tools/guide-wardrobe-check.mjs http://127.0.0.1:18854/
    node tools/studio-check.mjs http://127.0.0.1:18854/ http://127.0.0.1:18855/
    node tools/wardrobe-catalogue-check.mjs http://127.0.0.1:18855/

Sammenlign med kortene forfra, i trekvartprofil, fra siden og bagfra. Prøv især en langsom forbindelse, mistet grafik, et hurtigt dragtskift samt gentagne åbninger og lukninger. Kør også på fysiske telefoner før udgivelse.

## Outfits other than the hero's own (`hero-<look>-o-<outfit>.glb`)

Each is its own Tripo HD model from a pose image of the painted card, rigged and retargeted like the
realm-outfit hero, then fitted with `node tools/wardrobe-slots.mjs <raw dir> --new [hero-<key>]`.
`--new` borrows the slot labels from the same hero's realm outfit and adds rules a borrowed label
cannot give: legs, arms, hair and the companion are never cape; cloth under the cape is not cape;
the belt is found by its own colour ring; feet are always boots. Per-figure settings go in `hints`
(for example `petNear`, `petBy`, `beltAt`, `legBack`). `node tools/wardrobe-shares.mjs [key…]` prints
each slot's share of the surface.

Hints for stubborn capes (keys in `wardrobe-slots.json` are `hero-<key>`): `calm` hangs the cape from
the spine so it and the Leaf Cloak do not tear in the bow; `whole` keeps the full cape; `mend` joins
small scraps the cape encloses; `grow`/`growBy`/`outer` let the cape spread over its own patterns but
not onto cloth under it; `noHair`/`noPet` switch off the hair and companion guards when a scarf or hood
has the cape's colour; `top` and `hem` cap the cape's height. Twenty-one figures were regenerated from
a simpler pose image (one plain cape down the back, companion wholly on the shoulder).

A figure goes live only after a visual check in Steel, Leaf Cloak + Shield, and the bow.
`awaited` in `site/studio.js` lists the combinations that stay painted cards: not yet generated,
broken Tripo rig, or a fit that still shows a clear fault.

The `coat` hint (a margin, with `coatFrom` radians) is for a figure whose cape has a colour of its own: the coat's colours are learnt from the front of the body and the cape's from straight behind, and what looks more like the coat round the sides is not cape. `hero-olive-scarf-black-veil-ombi-o-lumen` was regenerated with a honey-gold cape to use it; a patch of the coat's rear skirt still goes with the cape in the side views, which the user accepted on 2026-12-13, so the figure is shown.
