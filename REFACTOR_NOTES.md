# Refactor notes

This copy preserves the existing visual design while moving inline `<style>` blocks into external CSS files.

## What changed

- Added `/css/base.css` as the shared global stylesheet scaffold.
- Added `/css/plant-profile.css` for future shared plant-profile styling.
- Added `/css/directory.css` for future directory/index styling.
- Added `/css/about.css` for future about-page styling.
- Extracted each page’s original inline CSS into `/css/pages/`.
- Updated each HTML file to load the shared CSS files plus its extracted page-specific CSS file.
- Fixed the `Wildlife/` folder capitalization in common links/fetch paths.
- Fixed `Wildlife/wildlife.json` so Carpenter Bee points to `carpenter-bee_1.html`.
- Fixed any `plants.json` reference to `foxglove-beardtongue.html` to use `penstemon.html` when present.

## Why this is a safe first refactor

The page-specific CSS files contain the original inline CSS, so the current handcrafted visual identity should remain intact. This creates the shared CSS architecture without flattening each plant profile’s personality.

## Recommended next phase

Move repeated rules gradually from `/css/pages/plants-*.css` into `/css/plant-profile.css`, starting with navigation, page layout, botanical plate/card components, footer, tag/chip styles, and mobile breakpoints.

## Pages extracted

- `index.html` → `css/pages/index.css` (26,609 CSS characters)
- `about.html` → `css/pages/about.css` (15,527 CSS characters)
- `plants/switchgrass.html` → `css/plants/switchgrass.css` (10,375 CSS characters)
- `plants/purple-coneflower.html` → `css/plants/purple-coneflower.css` (14,163 CSS characters)
- `plants/goldenrod.html` → `css/plants/goldenrod.css` (13,980 CSS characters)
- `plants/catmint.html` → `css/plants/catmint.css` (11,793 CSS characters)
- `plants/index.html` → `css/plants/index.css` (13,567 CSS characters)
- `plants/ironweed.html` → `css/plants/ironweed.css` (14,118 CSS characters)
- `plants/mountain-mint.html` → `css/plants/mountain-mint.css` (16,341 CSS characters)
- `plants/penstemon.html` → `css/plants/penstemon.css` (14,245 CSS characters)
- `plants/witch-hazel.html` → `css/plants/witch-hazel.css` (14,019 CSS characters)
- `plants/cardinal-flower.html` → `css/plants/cardinal-flower.css` (13,575 CSS characters)
- `plants/little-bluestem.html` → `css/plants/little-bluestem.css` (13,956 CSS characters)
- `plants/pennsylvania-sedge.html` → `css/plants/pennsylvania-sedge.css` (13,294 CSS characters)
- `plants/false-sunflower.html` → `css/plants/false-sunflower.css` (14,762 CSS characters)
- `plants/butterfly-weed.html` → `css/plants/butterfly-weed.css` (13,611 CSS characters)
- `plants/purple-lovegrass.html` → `css/plants/purple-lovegrass.css` (13,442 CSS characters)
- `plants/fox-sedge.html` → `css/plants/fox-sedge.css` (11,863 CSS characters)
- `plants/coreopsis.html` → `css/plants/coreopsis.css` (13,548 CSS characters)
- `plants/aster.html` → `css/plants/aster.css` (17,041 CSS characters)
- `plants/honey-locust.html` → `css/plants/honey-locust.css` (13,519 CSS characters)
- `plants/rattlesnake-master.html` → `css/plants/rattlesnake-master.css` (13,373 CSS characters)
- `plants/joe-pye-weed.html` → `css/plants/joe-pye-weed.css` (13,373 CSS characters)
- `plants/golden-alexanders.html` → `css/plants/golden-alexanders.css` (14,527 CSS characters)
- `plants/black-eyed-susan.html` → `css/plants/black-eyed-susan.css` (14,835 CSS characters)
- `plants/wild-bergamot.html` → `css/plants/wild-bergamot.css` (11,519 CSS characters)
- `plants/swamp-milkweed.html` → `css/plants/swamp-milkweed.css` (12,073 CSS characters)
- `plants/white-oak.html` → `css/plants/white-oak.css` (14,643 CSS characters)
- `plants/prairie-dropseed.html` → `css/plants/prairie-dropseed.css` (14,157 CSS characters)
- `plants/liatris.html` → `css/plants/liatris.css` (13,433 CSS characters)
- `plants/red-buckeye.html` → `css/plants/red-buckeye.css` (13,017 CSS characters)
- `plants/serviceberry.html` → `css/plants/serviceberry.css` (14,805 CSS characters)
- `plants/bur-oak.html` → `css/plants/bur-oak.css` (14,951 CSS characters)
- `Wildlife/index.html` → `css/wildlife/index.css` (9,082 CSS characters)
- `Wildlife/carpenter-bee_1.html` → `css/wildlife/carpenter-bee.css` (13,600 CSS characters)

## Known remaining content gap

- `plants/serviceberry.html` and `plants/plants.json` reference `nodding-onion.html`, but no Nodding Onion profile file exists in this repository yet. I left this as-is because it looks like a planned future plant profile, not a path typo.

## Companion auto-linking pass

Added a shared script at `js/plant-profile.js` that automatically turns `.companion-common` plant names into links by matching them against `plants/plants.json`. Existing manually linked companions are preserved.

Added shared companion-link styling to `css/plant-profile.css` so future plant pages do not need to repeat the same CSS.

Added `aliases` entries to `plants/plants.json` for common companion wording variants such as `Goldenrods`, `Tall Goldenrod`, `New England Aster`, `White Wood Aster`, `Black Eyed Susan`, and scientific names.

Each individual plant profile now loads the shared behavior with:

```html
<script src="../js/plant-profile.js"></script>
```

Known intentional open item: `nodding-onion.html` is still referenced in `plants.json`, but the page has not been created yet. Once that file exists, companion links to Nodding Onion should start working automatically.


## Botanical plate placeholders

Added placeholder botanical plate sections to plant pages that did not yet have a plate. Each placeholder looks for `images/[plant-page-slug]-plate.jpg`; adding an image with that exact filename will make it appear automatically.

Pages updated:
- `bur-oak.html`
- `butterfly-weed.html`
- `cardinal-flower.html`
- `catmint.html`
- `coreopsis.html`
- `fox-sedge.html`
- `honey-locust.html`
- `joe-pye-weed.html`
- `liatris.html`
- `little-bluestem.html`
- `mountain-mint.html`
- `pennsylvania-sedge.html`
- `prairie-dropseed.html`
- `red-buckeye.html`
- `switchgrass.html`
- `white-oak.html`
- `wild-bergamot.html`
- `witch-hazel.html`


## Wildlife navigation update
- Added a shared top return navigation component for wildlife profile pages.
- Wildlife profiles now include links back to Home, the Wildlife Directory, and the Plant Directory.
- Styling lives in `/css/base.css` under `.site-return-nav`.


## Plant page consistency update

- Standardized plant profile plate eyebrow labels to `Botanical Plate`.
- Updated Serviceberry, False Sunflower, and Black-eyed Susan to use the shared botanical-plate placeholder frame pattern.
- Removed duplicate inline scroll-reveal scripts from those three newer plant pages so they rely on `../js/plant-profile.js`.
- No page visual redesigns were made.


## Plant page expansion: Spicebush, Blue Vervain, Woodland Phlox

- Added three new plant profiles built on the current Cup Plant page template: `plants/spicebush.html`, `plants/blue-vervain.html`, `plants/woodland-phlox.html`, each with its own stylesheet in `css/plants/` and an original hero SVG.
- Added matching entries to `data/plants.json`, with aliases so existing companion mentions (e.g. Blue Vervain on the Boneset, Cardinal Flower, Ironweed, Joe-Pye Weed, and Wingstem pages) auto-link through `js/plant-profile.js`.
- Added reciprocal `relatedPlantSlugs` on the pages that already named these plants as companions.
- Added `spicebush`, `vervain`, and `phlox` icons to the directory icon library in `plants/index.html`.
- Botanical plates follow the placeholder pattern: drop `images/spicebush-plate.jpg`, `images/blue-vervain-plate.jpg`, or `images/woodland-phlox-plate.jpg` into place and they appear automatically.


## Wildlife expansion: Monarch, Silver-spotted Skipper, Katydid, Cicada, Grasshopper

- Added five wildlife profiles built on the Eastern Tiger Swallowtail template: `wildlife/monarch.html`, `wildlife/silver-spotted-skipper.html`, `wildlife/katydid.html`, `wildlife/cicada.html`, `wildlife/grasshopper.html`, each with its own stylesheet in `css/wildlife/`, an original hero SVG, and an inline field-guide plate SVG.
- Added matching entries (with inline card icons) to `data/wildlife.json`.
- Added a new `singers` category ("Singers of Summer") to the wildlife directory for the katydid, cicada, and grasshopper, plus `tag-katydid`, `tag-cicada`, and `tag-grasshopper` tag styles in `css/wildlife/index.css`.
- Added `relatedWildlifeSlugs` back-links on the host and habitat plants in `data/plants.json` (milkweeds → monarch, honey locust → skipper, oaks → katydid and cicada, warm-season grasses → grasshopper).


## Wildlife: Large Milkweed Bug

- Added `wildlife/milkweed-bug.html` and `css/wildlife/milkweed-bug.css` on the wildlife template, in the Other Garden Life category beside the Aphid.
- First wildlife page with a **From the Garden** photo section: four garden photographs at `images/milkweed-bug-garden-1.jpg` through `-4.jpg`, resized to 1400 px. The `.garden-gallery` grid lives in the page stylesheet.
- Added the `data/wildlife.json` entry and `relatedWildlifeSlugs` back-links on Swamp Milkweed and Butterfly Weed.


## Plant page expansion: Elderberry, Sideoats Grama, Foamflower

- Added three more plant profiles on the Cup Plant template: `plants/elderberry.html` (third shrub, with a "Shrubs for Wet Ground" showcase), `plants/sideoats-grama.html` (seventh grass, with a "Meet the Gramas" showcase), and `plants/foamflower.html` (fifth groundcover, with a saxifrage-family "Telling Them Apart" showcase). Each has its own stylesheet in `css/plants/` and an original hero SVG.
- Added entries to `data/plants.json` with aliases, reciprocal `relatedPlantSlugs` on every existing page that already named these as companions, and `relatedWildlifeSlugs` to the new wildlife pages.
- Added `elderberry`, `sideoats`, and `foamflower` icons to the directory icon library in `plants/index.html`.
- Plates follow the placeholder pattern: `images/elderberry-plate.jpg`, `images/sideoats-grama-plate.jpg`, `images/foamflower-plate.jpg`.


## Plant page expansion: Great Blue Lobelia, Buttonbush, Christmas Fern

- Added three more plant profiles on the Cup Plant template: `plants/great-blue-lobelia.html` ("Meet the Lobelias" showcase), `plants/buttonbush.html` ("Shrubs of the Water's Edge" showcase), and `plants/christmas-fern.html` — the site's first fern, with a "Ferns for Ohio Shade" showcase and a "Who Shelters Here" wildlife section in place of pollinators.
- Christmas Fern uses `type: "Native Fern"`, `plantType: "Fern"`, the `tag-perennial` tag class, an empty `bloomSeasonTags`, and lives in the `wildflowers` category so it appears under Wildflowers & Perennials in the directory.
- Added entries to `data/plants.json` with aliases, reciprocal `relatedPlantSlugs` on the pages that already named these as companions, and wildlife back-links.
- Added `lobelia`, `buttonbush`, and `fern` icons to the directory icon library.


## Plant page expansion: Wild Hydrangea, Tuliptree, False Indigo

- Added three more plant profiles on the Cup Plant template: `plants/wild-hydrangea.html` ("Shrubs for Rocky Shade" showcase), `plants/tuliptree.html` (sixth tree, "Meet the Magnolias" showcase), and `plants/false-indigo.html` ("Meet the Wild Indigos" showcase).
- Added entries to `data/plants.json` with aliases, reciprocal `relatedPlantSlugs`, and wildlife back-links; added `tuliptree`, `false-indigo`, and `wild-hydrangea` to the relevant `relatedPlantSlugs` in `data/wildlife.json`.
- The Eastern Tiger Swallowtail wildlife page gained a "Host tree" plant-link row for Tuliptree, and the Silver-spotted Skipper page a False Indigo row, so the host plants named in their prose now link somewhere.
- Added `hydrangea`, `tuliptree`, and `baptisia` icons to the directory icon library.


## Plant page expansion: Virginia Creeper, Black Cherry

- Added `plants/virginia-creeper.html` — the site's first vine, in the `vines` category with the existing `tag-vine` tag class, so the directory's Vines filter and the home page's Vines type card now have an entry. Showcase: "Vines for Ohio Gardens" (Trumpet Honeysuckle, American Bittersweet, Dutchman's Pipe).
- Added `plants/black-cherry.html` — seventh tree and the tiger swallowtail's second host, with a "Meet the Native Cherries & Plums" showcase.
- Added entries to `data/plants.json` with aliases and wildlife back-links; added `black-cherry` and `virginia-creeper` to the relevant `relatedPlantSlugs` in `data/wildlife.json`.
- The Eastern Tiger Swallowtail page's host group now lists both Tuliptree and Black Cherry.
- Added `creeper` and `cherry` icons to the directory icon library.


## Plant page expansion: Native trees — Eastern Redbud, Pawpaw, Sugar Maple

- Added `plants/eastern-redbud.html` — eighth tree and the first small understory tree beyond Red Buckeye and Serviceberry, with an "Ohio's Understory Trees" showcase (Flowering Dogwood, Pawpaw, American Hornbeam).
- Added `plants/pawpaw.html` — Ohio's official native fruit, the zebra swallowtail's host, with an "Ohio's Native Fruit Trees" showcase (American Persimmon, Serviceberry, American Plum).
- Added `plants/sugar-maple.html` — the sugarbush tree, with a "Meet Ohio's Native Maples" showcase (Red, Silver, and Black Maple, Boxelder).
- Added entries to `data/plants.json` with aliases, and added `eastern-redbud`, `pawpaw`, and `sugar-maple` to the relevant `relatedPlantSlugs` in `data/wildlife.json`.
- Added `redbud`, `pawpaw`, and `maple` icons to the directory icon library.


## Red Buckeye → Ohio Buckeye conversion

- Red Buckeye (*Aesculus pavia*) is native to the southeastern US, not Ohio, so its profile was converted into **Ohio Buckeye (*Aesculus glabra*)**, Ohio's state tree. `plants/red-buckeye.html` and `css/plants/red-buckeye.css` were moved (`git mv`) to `plants/ohio-buckeye.html` and `css/plants/ohio-buckeye.css` and rewritten on the current tree template (Sugar Maple / Tuliptree): new hero SVG, flagship badge, keystone callout, wildlife hub, "Meet Ohio's Buckeyes" showcase (Ohio, Yellow, and Red Buckeye, Horse Chestnut), and a fresh-green / buckeye-chestnut palette.
- `plants/red-buckeye.html` is now a small redirect stub (meta refresh, canonical link, fallback link) so printed QR codes keep working. `scripts/validate-data.py` skips plant HTML files that contain a meta refresh, so the stub is not reported as a profile missing from `plants.json`.
- `data/plants.json`: the `red-buckeye` entry was replaced by `ohio-buckeye` (wildlife: bumble bee, cicada; habitats: floodplain, stream edge, woodland edge), and every `red-buckeye` in other plants' `relatedPlantSlugs` now points to `ohio-buckeye`. `data/wildlife.json`: Cicada now lists `ohio-buckeye`; Ruby-throated Hummingbird and Eastern Tiger Swallowtail dropped the buckeye. `data/habitats.json`: Floodplain and Stream Edge now list `ohio-buckeye`.
- Cross-links updated in context: the hummingbird page now leans on wild columbine for April arrivals; the tiger swallowtail page dropped its "Early nectar" buckeye row; the cicada page lists Ohio Buckeye with the canopy trees; companion lists on Spicebush, Witch Hazel (and its story 04), Woodland Phlox, Serviceberry, Floodplain (moved to the trees group), and Stream Edge now name Ohio Buckeye; White Oak's "Woodland edge shrubs" list dropped it (dry upland oak, bottomland buckeye).
- Added an `ohio-buckeye` icon to the directory icon library (Red Buckeye had none and used the fallback).
- The botanical plate placeholder points at `images/ohio-buckeye-plate.jpg` (not yet drawn). `images/red-buckeye-plate.jpg` depicted the red species and was later deleted as unused.

## Missing botanical plates

- `css/plant-profile.css` now hides the whole Botanical Plate section when its image fails to load, so visitors no longer see the "Plate pending" placeholder and file name. Adding `images/<slug>-plate.jpg` makes the section appear again with no HTML change.

## New pages: Flowering Dogwood, American Persimmon, Zebra and Black Swallowtails

- **Trees:** `plants/flowering-dogwood.html` and `plants/american-persimmon.html`, each with a stylesheet copied from `css/plants/pawpaw.css` and recolored, a `plants.json` entry, a directory icon (`dogwood`, `persimmon`) in `plants/index.html`, and a "Where It Fits" section. Added to the plant lists on Woodland Edge, Woodland Understory (dogwood) and Oak Savanna (persimmon), and in `habitats.json`. Plate briefs added to `PLATE_BRIEFS.md`.
- **Butterflies:** `wildlife/zebra-swallowtail.html` and `wildlife/black-swallowtail.html`, with stylesheets copied from `css/wildlife/spicebush-swallowtail.css` and recolored, hand-drawn hero and field-guide plate SVGs, and `wildlife.json` entries (reusing the swallowtail directory icon).
- **Cross-links:** Pawpaw gained a "Where It Fits" section (Zebra Swallowtail, Hover Fly) and links to the persimmon page; Eastern Redbud links to dogwood; Golden Alexanders and the Spicebush Swallowtail look-alikes link to Black Swallowtail; the Stream Edge and Rain Garden insect tags link to the new butterflies. Pawpaw's persimmon card no longer says the fruit ripens "after frost", matching the persimmon page.


## White-tailed Deer page and deer-resistant filter

- New wildlife page `wildlife/white-tailed-deer.html` with `css/wildlife/white-tailed-deer.css`. The palette was copied from the cardinal page's tokens and recolored to tawny browns.
  - It is the first entry in the directory's `mammals` category (`tagClass: tag-mammal`).
  - The doe, antler and fawn-spot drawings are shared `<defs>` at the top of the page, used by both the hero and the plate. The coat color comes from `currentColor`.
  - The plate's right panel shows deer signs: track, torn versus clean-cut browse, antler rub, bed and droppings.
- `plants.json` has a new optional boolean, `deerResistant`, set on 28 plants. The validator checks that it is a boolean.
  - `plants/index.html` turns it into a "Deer" facet group with one chip, "Deer resistant", and a "Deer resistant" trait on each card.
  - `plants/index.html?deer=resistant` opens the directory with that filter on (facet groups may declare `param`/`paramValue`).
- Which plants are tagged: only plants backed by at least one source.
  - Rutgers NJAES "Landscape Plants Rated by Deer Resistance" (ratings A or B).
  - Ohio lists: Ohio Division of Wildlife's native deer-resistant list and the City of Worthington list.
  - Plant pages that already said deer avoid the plant.
  - Plants with mixed reports were left untagged, including asters, liatris, black-eyed Susan, Joe Pye weed, phlox and the browsed trees.
- Back-links: a "White-tailed Deer" chip was added to the Where It Fits section of the 13 plants the deer page features. Eastern redbud got its first Where It Fits section. The same 13 plants list `white-tailed-deer` in `relatedWildlifeSlugs`.
