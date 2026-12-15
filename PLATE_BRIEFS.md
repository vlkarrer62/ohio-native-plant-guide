# Botanical Plate Briefs

These are descriptions for the 35 plant pages that still need a botanical plate. Each one matches the look of the existing plates, such as `images/serviceberry-plate.jpg`. The facts in each sidebar are copied from `data/plants.json` and the plant's page, so the plate will agree with the page it sits on.

## How to use these

1. Copy the **house style** paragraph below, then add the brief for one plant after it.
2. Save the finished image as a PNG named like `images/<slug>-plate.png` (use the slug in the brief's file name), inside `images/`.
3. Check the **Get right** line against the drawing before saving. Image tools often get these details wrong.
4. Run `python3 scripts/optimize-plates.py` (needs Pillow). It turns each new PNG into a roughly 400 KB JPG, which is the file the page loads, and deletes the PNG.
5. Commit the JPG. The Botanical Plate section on that plant's page appears on its own, with no HTML change.

Use a landscape image at about **1536 × 1024 pixels** (3:2), the same size as most existing plates.

## House style (paste before every brief)

> A vintage botanical field plate, as in a 19th-century natural history book. Fine pen-and-ink line work with soft, muted watercolor washes, on warm cream, slightly aged paper. Landscape layout. Top left: the Latin name in large serif small capitals, the common name below it in spaced small capitals, then a thin rule and the italic heading "Plant Profile". Down the left side, a short list of profile facts in small italic serif type, separated by thin rules. In the center: one large, accurate drawing of the whole plant in its natural form. Around it on the right: 3 or 4 smaller detail drawings, each with a short italic label connected by a thin leader line. Botanically accurate proportions and colors. Muted, natural palette. No photographs, no modern graphics, no borders with icons, no text other than the labels described.

---

## Trees

### American Persimmon — `images/american-persimmon-plate.jpg`
- **Title:** *Diospyros virginiana* · American Persimmon
- **Profile facts:** native tree · 30–60 ft. tall · blooms May–June · fruits September–November · full sun to part shade · dry to moist soils
- **Main drawing:** an upright tree with an oval crown at the edge of an old field, late in fall, with orange fruit still hanging on bare branches.
- **Details:**
  - *round orange fruit, 1–2 in across, capped with a four-lobed brown calyx*, plus one soft, wrinkled fully ripe fruit
  - *small cream-yellow bell-shaped flower*
  - *glossy, smooth-edged oval leaf*
  - *thick, dark bark broken into small square blocks*
- **Get right:** fruit is small and round, not the large, flattened grocery persimmon. Leaf edges are smooth.

### Black Cherry — `images/black-cherry-plate.jpg`
- **Title:** *Prunus serotina* · Black Cherry
- **Profile facts:** large native tree · 50–80 ft. tall · blooms May · fruits August–September · full sun · medium soils
- **Main drawing:** a tall tree with a straight trunk and an irregular, oval crown.
- **Details:**
  - *drooping racemes of small white flowers* (May), 4–6 in long
  - *hanging clusters of dark cherries*, ripening red to glossy purple-black
  - *narrow, glossy leaf with fine incurved teeth*, with a fringe of rusty hairs along the midrib underneath
  - *dark, scaly bark like burnt potato chips* on the old trunk; smooth reddish bark with horizontal lenticels on a young branch
- **Get right:** flower clusters hang down, not upright. Leaves are long and narrow (about 2–6 in), not broad.

### Bur Oak — `images/bur-oak-plate.jpg`
- **Title:** *Quercus macrocarpa* · Bur Oak
- **Profile facts:** large native tree · 60–80 ft. tall · catkins April–May · acorns in fall · full sun · dry to medium soils
- **Main drawing:** a massive, broad-crowned open-grown oak with thick, spreading lower limbs, like a lone savanna tree.
- **Details:**
  - *large acorn in a deep, fringed "mossy" cup* covering half or more of the nut
  - *leaf with a deep pair of sinuses near the middle* nearly reaching the midrib, and a broad, rounded, lobed upper half
  - *corky ridges on young twigs*
  - *thick, deeply furrowed gray bark*
- **Get right:** the acorn cup has a shaggy fringe of long scales at its rim. Leaf lobes are rounded, with no bristle tips.

### Eastern Redbud — `images/eastern-redbud-plate.jpg`
- **Title:** *Cercis canadensis* · Eastern Redbud
- **Profile facts:** small native tree · 20–30 ft. tall · blooms April · full sun to part shade · medium soils
- **Main drawing:** a small, low-branched tree with a broad, rounded crown, covered in magenta-pink bloom on bare branches before the leaves.
- **Details:**
  - *clusters of small pea-like flowers growing straight from the bark* of branches and trunk
  - *heart-shaped leaf with a smooth edge*
  - *flat brown seed pods* hanging in clusters into winter
  - *zigzag twig*
- **Get right:** flowers are rosy magenta-pink, not red, and they appear before the leaves. Leaf edges are smooth, with no teeth.

### Flowering Dogwood — `images/flowering-dogwood-plate.jpg`
- **Title:** *Cornus florida* · Flowering Dogwood
- **Profile facts:** small native tree · 15–30 ft. tall · blooms April–May · fruits September–October · part shade to full sun · medium, well-drained soils
- **Main drawing:** a small tree with flat, layered, horizontal branches covered in white blossoms, under the edge of taller trees.
- **Details:**
  - *one "flower": four broad white bracts, each with a brownish notch at the tip*, around a button of tiny green-yellow true flowers
  - *cluster of glossy scarlet oval fruit* beside a *wine-red fall leaf*
  - *oval leaf with veins curving toward the tip*, in opposite pairs
  - *blocky, checkered "alligator" bark*, with a *gray, button-shaped flower bud* on a winter twig
- **Get right:** bracts are rounded with a notched tip, not pointed (pointed bracts are the Asian kousa dogwood). The true flowers are the small green-yellow center.

### Honey Locust — `images/honey-locust-plate.jpg`
- **Title:** *Gleditsia triacanthos* · Honey Locust
- **Profile facts:** native tree · 30–70 ft. tall · blooms May–June · full sun · adaptable, drought-tolerant
- **Main drawing:** a tree with a short trunk and an open, airy crown of fine, feathery foliage casting light shade.
- **Details:**
  - *once- and twice-compound leaves* made of many small oval leaflets
  - *long, twisted, strap-like brown seed pods*, 8–18 in long
  - *clusters of branched thorns on the trunk* of the wild tree (add a small note: *street trees are thornless forms*)
  - *small greenish-yellow flowers in slender clusters*
- **Get right:** leaflets are small, under 1.5 in. Pods are flat and twisted, not round beans.

### Ohio Buckeye — `images/ohio-buckeye-plate.jpg`
- **Title:** *Aesculus glabra* · Ohio Buckeye
- **Profile facts:** native tree · 20–40 ft. tall · blooms April–May · full sun to part shade · medium to moist soils
- **Main drawing:** a medium tree with a rounded crown, in leaf and holding upright, pale flower clusters, with a stream bank at its base.
- **Details:**
  - *upright clusters of pale yellow-green flowers*, with long stamens sticking out past the petals
  - *palmate leaf of five leaflets*, toothed, spreading like fingers from one point
  - *prickly husk split open to show a glossy brown nut with a pale "eye"*
  - *gray, furrowed, scaly bark*
- **Get right:** flowers are pale yellow-green, not red and not white. The husk is spiny; the nut is a deep chestnut brown with a tan spot.

### Pawpaw — `images/pawpaw-plate.jpg`
- **Title:** *Asimina triloba* · Pawpaw
- **Profile facts:** small native tree · 15–30 ft. tall · blooms April–May · fruits September · part shade to full sun · medium to moist soils
- **Main drawing:** a slender understory tree with a cone-shaped crown of very large drooping leaves, and smaller suckers around it forming a patch.
- **Details:**
  - *nodding maroon flower with six petals in two layers*, opening before the leaves
  - *cluster of green fruit*, plus *a cut fruit with yellow custard flesh and large brown seeds*
  - *long, drooping, tropical-looking leaf* (up to 12 in), widest toward the tip
  - *zebra swallowtail* butterfly, the pawpaw's specialist
- **Get right:** flowers are deep maroon-purple and hang downward. Leaves are smooth-edged and broadest near the tip.

### Sugar Maple — `images/sugar-maple-plate.jpg`
- **Title:** *Acer saccharum* · Sugar Maple
- **Profile facts:** large native tree · 60–80 ft. tall · blooms April · full sun to full shade · medium to moist soils
- **Main drawing:** a large tree with a dense, oval crown in brilliant fall color: orange, red and gold together.
- **Details:**
  - *five-lobed leaf with a few large pointed teeth and smooth, U-shaped notches* between the lobes
  - *paired winged seeds in a horseshoe shape*
  - *small yellow-green flowers hanging on long, thread-like stalks*
  - *a sap spout and bucket* on a gray trunk with furrowed plates
- **Get right:** leaf edges between the points are smooth, not finely toothed. The notches between lobes are rounded. Seed wings are nearly parallel, not spread wide.

### Tuliptree — `images/tuliptree-plate.jpg`
- **Title:** *Liriodendron tulipifera* · Tuliptree
- **Profile facts:** large native tree · 70–100 ft. tall · blooms May–June · full sun · medium to moist soils
- **Main drawing:** a very tall tree with a straight trunk free of branches for much of its height and a narrow, high crown.
- **Details:**
  - *tulip-shaped flower*: green-yellow petals with a bright orange band at the base
  - *four-lobed leaf with a squared-off, notched tip*
  - *upright cone-like cluster of winged seeds*, holding on into winter
  - *eastern tiger swallowtail*, which uses the tree as a host
- **Get right:** the leaf tip is cut straight across with a shallow notch, not pointed. Flowers are cup-shaped and upright.

### White Oak — `images/white-oak-plate.jpg`
- **Title:** *Quercus alba* · White Oak
- **Profile facts:** large native tree · 60–100 ft. tall · catkins April–May · acorns in fall · full sun to part shade · dry to medium soils
- **Main drawing:** a large oak with a broad, spreading crown and a sturdy trunk.
- **Details:**
  - *leaf with 7–9 rounded, finger-like lobes* and no bristle tips
  - *oblong acorn in a shallow, warty, bowl-shaped cup* covering about a quarter of the nut
  - *pale ash-gray bark in loose, flaking vertical plates*
  - *wine-red fall leaf*
- **Get right:** lobes are rounded with no bristles. The acorn cup is a shallow bowl, not fringed.

---

## Shrubs and vines

### Buttonbush — `images/buttonbush-plate.jpg`
- **Title:** *Cephalanthus occidentalis* · Buttonbush
- **Profile facts:** native shrub · 6–12 ft. tall · blooms June–August · full sun to part shade · moist to wet soils
- **Main drawing:** a rounded, multi-stemmed shrub at the edge of shallow water.
- **Details:**
  - *round white flower head like a pincushion*, about 1–1.5 in across, with long styles sticking out
  - *round brown seed ball*, persisting into winter
  - *glossy leaves in pairs or whorls of three*
  - a *butterfly or bumble bee* on a flower head
- **Get right:** flower heads are perfect spheres. Leaves are smooth-edged and shiny.

### Elderberry — `images/elderberry-plate.jpg`
- **Title:** *Sambucus canadensis* · Elderberry
- **Profile facts:** native shrub · 5–12 ft. tall · blooms June–July · fruits August–September · full sun to part shade · moist to wet soils
- **Main drawing:** a multi-stemmed, arching shrub carrying broad, flat-topped white flower clusters.
- **Details:**
  - *flat-topped cluster of tiny cream-white flowers*, up to 10 in across
  - *drooping cluster of small purple-black berries on purple-red stalks*
  - *compound leaf of 5–11 toothed leaflets*, arranged in pairs
  - *stem with raised, warty lenticels*
- **Get right:** clusters are flat-topped, not cone-shaped, and berries are black-purple, not red (red ones are a different species).

### Spicebush — `images/spicebush-plate.jpg`
- **Title:** *Lindera benzoin* · Spicebush
- **Profile facts:** native shrub · 6–12 ft. tall · blooms March–April · fruits September · part shade to full sun · medium to moist soils
- **Main drawing:** a rounded woodland shrub in early spring, its bare branches dotted with tiny yellow flowers, under taller trees.
- **Details:**
  - *small clusters of tiny yellow flowers* along bare twigs
  - *glossy oval red berries* in fall (female plants only)
  - *smooth-edged oval leaf*, turning gold in fall
  - *spicebush swallowtail caterpillar* with large false eyespots, beside its folded-leaf shelter
- **Get right:** flowers are tiny, in tight clusters, and appear before the leaves. Leaf edges are smooth.

### Virginia Creeper — `images/virginia-creeper-plate.jpg`
- **Title:** *Parthenocissus quinquefolia* · Virginia Creeper
- **Profile facts:** native vine · climbs 30–50 ft. · blooms June–July · fruits late August–September · full sun to full shade · dry to moist soils
- **Main drawing:** the vine climbing a tree trunk, with leaves turning scarlet.
- **Details:**
  - *compound leaf of five toothed leaflets*, spreading from one point (label: *five leaflets, not three*)
  - *blue-black berries on bright red stalks*
  - *tendrils ending in small adhesive pads*
  - *scarlet fall leaf*
- **Get right:** always five leaflets. Three leaflets would make it look like poison ivy.

### Wild Hydrangea — `images/wild-hydrangea-plate.jpg`
- **Title:** *Hydrangea arborescens* · Wild Hydrangea
- **Profile facts:** native shrub · 3–5 ft. tall · blooms June–August · part shade to full shade · medium to moist soils
- **Main drawing:** a low, mounding shrub on a shaded slope, holding flat flower clusters.
- **Details:**
  - *flat-topped cluster of tiny cream fertile flowers*, with only a few larger white sterile florets around the rim
  - *broad, oval leaf with toothed edges*, in opposite pairs
  - *dried brown flower head* in winter
  - *peeling, papery bark* on an older stem
- **Get right:** draw the wild form with flat, lacy clusters, not the big round white "snowball" heads of garden cultivars.

### Witch Hazel — `images/witch-hazel-plate.jpg`
- **Title:** *Hamamelis virginiana* · Witch Hazel
- **Profile facts:** native shrub · 10–20 ft. tall · blooms October–December · part shade to full sun · medium to moist soils
- **Main drawing:** a large, spreading, multi-stemmed shrub in late fall, with yellow flowers along bare or yellow-leaved branches.
- **Details:**
  - *spidery yellow flower with four thin, ribbon-like petals*
  - *woody seed capsule splitting open and shooting out a shiny black seed*
  - *leaf with wavy, scalloped edges and a lopsided base*
  - *zigzag branch* with flowers and last year's capsules together
- **Get right:** petals are thin, crinkled ribbons. It blooms in late fall, so no bright green spring foliage.

---

## Wildflowers

### Blue Vervain — `images/blue-vervain-plate.jpg`
- **Title:** *Verbena hastata* · Blue Vervain
- **Profile facts:** wet-meadow wildflower · 2–5 ft. tall · blooms July–September · full sun to part shade · moist to wet soils
- **Main drawing:** a tall, upright plant branching at the top into a candelabra of slender flower spikes, with fibrous roots in damp ground.
- **Details:**
  - *slender, pencil-like spike* with a ring of tiny violet-blue flowers opening as it climbs upward
  - *lance-shaped, toothed leaves in opposite pairs*, some with small lobes at the base
  - *square stem* in cross-section
  - a *small native bee* at the flowers
- **Get right:** spikes are thin and stiff, and only a narrow band of each spike is in bloom at once.

### Cardinal Flower — `images/cardinal-flower-plate.jpg`
- **Title:** *Lobelia cardinalis* · Cardinal Flower
- **Profile facts:** native perennial · 2–4 ft. tall · blooms July–September · full sun to part shade · moist to wet soils
- **Main drawing:** an upright spike of brilliant scarlet flowers rising from a low leafy rosette at a stream edge.
- **Details:**
  - *a single tubular scarlet flower*: three-lobed lower lip, two narrow upper lobes, and a column of stamens arching from the top
  - *ruby-throated hummingbird* feeding at the spike
  - *lance-shaped, toothed leaf*
  - *low winter rosette*
- **Get right:** a deep true scarlet red. Flowers point outward along one tall spike.

### Catmint — `images/catmint-plate.jpg`
- **Title:** *Nepeta × faassenii* · Catmint
- **Profile facts:** garden hybrid, not native · 1–2 ft. tall · blooms May–September (shear to repeat) · full sun · dry to medium soils · sterile, sets no seed
- **Main drawing:** a soft, mounding clump of gray-green foliage covered in lavender-blue flower spikes.
- **Details:**
  - *small, two-lipped lavender-blue flowers in whorls* along the spike
  - *small, gray-green, heart-shaped leaf with scalloped edges*
  - *square stem*
  - a *bumble bee* visiting the flowers
- **Get right:** keep the sidebar note that this is a non-native garden plant, since the page says so.

### Coreopsis — `images/coreopsis-plate.jpg`
- **Title:** *Coreopsis* spp. · Tickseed
- **Profile facts:** native perennial · 1–8 ft. tall, by species · blooms June–September · full sun · dry to medium soils
- **Main drawing:** a clump of lance-leaved coreopsis (*Coreopsis lanceolata*), with golden flowers held high on long, mostly bare stalks over leaves at the base.
- **Details:**
  - *golden-yellow flower with eight rays, each with a toothed tip*, and a yellow center
  - *seed head* and a few flat, winged seeds (the "ticks")
  - *lance-shaped leaf* from the base of the plant
  - small inset: *tall tickseed (C. tripteris), 4–8 ft*, with its three-parted leaf
- **Get right:** ray tips are notched with small teeth. The center is yellow, not dark.

### False Indigo — `images/false-indigo-plate.jpg`
- **Title:** *Baptisia australis* · False Indigo
- **Profile facts:** native perennial · 3–4 ft. tall · blooms May–June · full sun · dry to medium soils
- **Main drawing:** a bushy, rounded clump with upright spikes of blue-purple pea flowers, and a deep taproot below ground.
- **Details:**
  - *spike of blue-purple pea-like flowers*
  - *blue-green leaf of three leaflets*
  - *inflated black seed pods* that rattle in fall
  - *wild indigo duskywing*, the butterfly that feeds on it
- **Get right:** leaves have three rounded leaflets. Pods turn charcoal-black.

### Foamflower — `images/foamflower-plate.jpg`
- **Title:** *Tiarella cordifolia* · Foamflower
- **Profile facts:** woodland groundcover · 6–12 in. tall · blooms April–May · part shade to full shade · medium to moist soils
- **Main drawing:** a low carpet of leaves on the forest floor, linked by runners, with spikes of white flowers rising above.
- **Details:**
  - *bottlebrush spike of small white star-shaped flowers* with long stamens and pinkish buds
  - *hairy, heart- to maple-shaped leaf*, some with maroon veins
  - *runner* rooting into a new plant
  - a *small spring bee*
- **Get right:** flowers are frothy and white on short spikes. Leaves form a ground-hugging mat.

### Great Blue Lobelia — `images/great-blue-lobelia-plate.jpg`
- **Title:** *Lobelia siphilitica* · Great Blue Lobelia
- **Profile facts:** wet-meadow wildflower · 2–4 ft. tall · blooms August–October · full sun to part shade · moist to wet soils
- **Main drawing:** an upright, leafy stem topped with a dense spike of blue flowers, in damp ground.
- **Details:**
  - *a single blue two-lipped flower*, with white stripes on the lower lip
  - *bumble bee* pushing into the flower
  - *lance-shaped, toothed leaf*
  - *low basal rosette*
- **Get right:** flowers are a clear medium blue and crowded along the upper stem.

### Joe Pye Weed — `images/joe-pye-weed-plate.jpg`
- **Title:** *Eutrochium maculatum* · Joe Pye Weed
- **Profile facts:** perennial wildflower · 4–7 ft. tall · blooms July–September · full sun to part shade · medium to wet soils
- **Main drawing:** a tall, sturdy plant topped by a broad, flat-topped dome of dusty mauve-pink flower clusters.
- **Details:**
  - *flat-topped cluster of small mauve-pink fuzzy flowers*
  - *purple-spotted stem* with *leaves in whorls of four or five*
  - *lance-shaped, toothed leaf*
  - an *eastern tiger swallowtail* on the flower head
- **Get right:** the stem is spotted or blotched purple and the flower head is flat-topped.

### Mountain Mint — `images/mountain-mint-plate.jpg`
- **Title:** *Pycnanthemum* spp. · Mountain Mint
- **Profile facts:** native perennial · 2–4 ft. tall · blooms mid–late summer · full sun to part shade · medium soils, adaptable
- **Main drawing:** a bushy clump of short-toothed mountain mint (*Pycnanthemum muticum*), with flat-topped flower heads framed by frosted, silvery bracts.
- **Details:**
  - *flat head of tiny white-to-pale-pink flowers with purple speckles*
  - *silvery-white bracts* just under the flower heads
  - *broad, oval, toothed leaves in opposite pairs on a square stem*
  - *wasps, small bees and a beetle* crowding one flower head
  - small inset: *narrow-leaved mountain mint (P. tenuifolium)*
- **Get right:** the silvery bracts are the key look. The plant should be busy with insects.

### Wild Bergamot — `images/wild-bergamot-plate.jpg`
- **Title:** *Monarda fistulosa* · Wild Bergamot
- **Profile facts:** native perennial · 2–4 ft. tall · blooms midsummer · full sun to part shade · dry to medium soils
- **Main drawing:** an upright clump with many stems ending in lavender pom-pom flower heads.
- **Details:**
  - *round lavender head of tubular, two-lipped flowers*
  - *gray-green, toothed leaves in opposite pairs on a square stem*
  - *bumble bee* or *hummingbird clearwing moth* at a flower head
  - *dried seed head* in winter
- **Get right:** flowers are soft lavender-pink, not red.

### Wingstem — `images/wingstem-plate.jpg`
- **Title:** *Verbesina alternifolia* · Wingstem
- **Profile facts:** bottomland wildflower · 3–8 ft. tall · blooms late summer to fall · full sun to part shade · medium to moist soils
- **Main drawing:** a tall plant with loose, branched clusters of yellow flowers, in a floodplain thicket.
- **Details:**
  - *yellow flower with a few drooping, uneven rays* around a round, greenish-yellow center
  - *stem with leafy "wings"* running down it
  - *spiky round seed head*
  - *lance-shaped leaves, one per node*, alternating up the stem
- **Get right:** rays are few and droop backward. The winged stem is the key feature.

### Woodland Phlox — `images/woodland-phlox-plate.jpg`
- **Title:** *Phlox divaricata* · Woodland Phlox
- **Profile facts:** spring wildflower · 8–15 in. tall · blooms April–May · part shade to shade · medium to moist soils
- **Main drawing:** low, loose clusters of pale blue-lavender flowers on the spring woodland floor.
- **Details:**
  - *five-petaled flower with a small notch at each petal tip*
  - *lance-oval leaves in opposite pairs*
  - *creeping stems* rooting along the ground
  - a *long-tongued butterfly*, such as a swallowtail or skipper, at the flowers
- **Get right:** petals are notched at the tip and the color is a soft blue to lavender.

---

## Grasses, sedges and ferns

### Christmas Fern — `images/christmas-fern-plate.jpg`
- **Title:** *Polystichum acrostichoides* · Christmas Fern
- **Profile facts:** native fern · 1–2 ft. tall · evergreen, no flowers · part shade to full shade · medium to moist soils
- **Main drawing:** an arching clump of dark green fronds rising from one crown on a shady slope.
- **Details:**
  - *a single leaflet with an "ear" at its base*, shaped like a Christmas stocking
  - *smaller fertile leaflets at a frond tip*, dotted with spore cases underneath
  - *silvery, scaly fiddlehead* uncurling in spring
  - *green fronds lying on snow* in winter
- **Get right:** fronds are divided only once, into simple leaflets, and are not lacy.

### Fox Sedge — `images/fox-sedge-plate.jpg`
- **Title:** *Carex vulpinoidea* · Fox Sedge
- **Profile facts:** native sedge · 1–3 ft. tall · seeds late spring to summer · full sun to part shade · moist to wet soils
- **Main drawing:** a dense, upright tuft of narrow leaves with bristly, brownish-green seed heads, at a wet edge.
- **Details:**
  - *dense, bristly seed head*, like a fox's tail
  - *triangular stem* in cross-section (label: *sedges have edges*)
  - *tiny beaked seed sac*, much enlarged
  - *fibrous roots* holding wet soil
- **Get right:** stems are three-sided. It's a sedge, so no grass-like feathery plumes.

### Little Bluestem — `images/little-bluestem-plate.jpg`
- **Title:** *Schizachyrium scoparium* · Little Bluestem
- **Profile facts:** warm-season grass · 2–4 ft. tall · seeds late summer through winter · full sun · dry to medium soils
- **Main drawing:** an upright clump of grass in fall, copper-orange with fluffy silvery seed tufts, with deep roots shown below ground.
- **Details:**
  - *stem with fluffy, silvery-white seed tufts*
  - *blue-green clump in summer*, beside the *copper-red clump in winter*
  - *flattened, bluish leaf base*
  - *deep, fibrous roots* reaching several feet down
- **Get right:** summer color is blue-green; fall and winter color is coppery orange-red.

### Pennsylvania Sedge — `images/pennsylvania-sedge-plate.jpg`
- **Title:** *Carex pensylvanica* · Pennsylvania Sedge
- **Profile facts:** native sedge · 6–8 in. tall · blooms April–May · part to full shade · dry to medium soils
- **Main drawing:** a low, soft carpet of fine arching leaves under the shade of oaks.
- **Details:**
  - *early spring flowering stem*: a cream-yellow male spike at the top, small female spikes below
  - *runners linking small tufts* underground
  - *reddish-purple leaf bases*
  - *oak leaves and an acorn* on the sedge carpet
- **Get right:** it's short and fine-textured, like a soft lawn, not an upright clump.

### Prairie Dropseed — `images/prairie-dropseed-plate.jpg`
- **Title:** *Sporobolus heterolepis* · Prairie Dropseed
- **Profile facts:** warm-season grass · 1½–3 ft. tall · seeds late summer to fall · full sun to part shade · dry to medium soils
- **Main drawing:** a round, fountain-like mound of fine, hair-thin leaves, with airy seed stems arching above.
- **Details:**
  - *open, airy seed head* on a slender stem
  - *small round seeds* dropping from the head
  - *orange-gold fall color*
  - *dense, deep fibrous roots*
- **Get right:** leaves are very fine and arching, forming a symmetrical fountain.

### Sideoats Grama — `images/sideoats-grama-plate.jpg`
- **Title:** *Bouteloua curtipendula* · Sideoats Grama
- **Profile facts:** warm-season grass · 1–3 ft. tall · blooms July–September · full sun · dry to medium soils
- **Main drawing:** a tufted clump with slender stems, each lined with small oat-like spikelets hanging along one side.
- **Details:**
  - *stem with spikelets all hanging to one side*
  - *spikelets in bloom* with tiny orange-red anthers
  - *blue-green leaf with hairs along its edges*
  - *straw-colored winter stems*
- **Get right:** all the spikelets hang from one side of the stem, like a flag.
