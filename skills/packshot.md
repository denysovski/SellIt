[Nine ways](README.md) · [The check](../images/CHECK.md) · [Prompts](../images/PROMPTS.md)

# Packshot

**A photo from a phone becomes a clean picture for the shop.** The product alone, even light, every letter right.

## You give
Three to five photos by a window: front, back, side, the label close, one detail of the material. Put them into `brands/<brand>/products/<product>/`. One is enough to start, but every side that isn't shown is a side that will be invented.

## Claude does

**1. Looks, and writes `FACTS.md`** next to the photos.
- *Form:* proportions (height to width), edges, how it closes, what is not symmetrical.
- *Material:* what it feels like. "Thick brushed cotton", "matte glass with a slight green tint", never "premium".
- *Details:* seams, zips, cap, thread, the size of the label.
- *Words:* every word on the product, **exactly as written**, with capitals, and where it stands. Small print that can't be read is marked "unreadable", not guessed.
- *Colours* in HEX, read from the lightest neutral photo.

**2. Chooses one way to stand it.**
- **Standing,** straight on: bottles, tubes, boxes, electronics.
- **From above,** laid flat: accessories, sets, stationery, food.
- **As if worn, without a person:** jackets, dresses, hoodies. The inside of the collar is visible.
- **Folded:** t-shirts, knitwear, towels. Good when the material is the reason to buy.

**3. Writes the prompt in four parts,** always in this order.

> **The picture.** One studio photograph of the [product] from Images 1 to 4. They show the same object from different sides. [It stands straight on, the camera at the height of its middle.]
>
> **The product.** [Five to eight sentences from FACTS.md: form, material, details.] The words on it, exactly: "[…]" large in the middle, "[…]" small at the bottom edge.
>
> **What must stay.** Shape, proportions, colours, material and every letter are the same as in the photos. If something cannot be seen in them, keep it plain.
>
> **The studio.** Large soft light from the upper left, a weaker one from the right, neutral daylight. Plain #F4F4F2 behind and below, without an edge. A small soft shadow where it touches the ground. The product fills 80 % of the height, sharp from front to back. No people, no hands, no props, no dust, no equipment in the picture.

**4. Checks the result against the photos,** letter by letter, then proportions, then colour. Not "looks good": three sentences about what is different.

**5. Keeps it:** `node tools/brand.mjs keep <brand> packshots <product> result.png --prompt prompt.txt`

## When it goes wrong
- **Wrong letters:** add a photo of the label alone, filling the frame, and say in the prompt which image it is.
- **Wrong proportions:** add a photo from exactly the front, from two metres, zoomed in. Phones bend things that are close.
- **Looks like plastic:** name one real flaw of the material and ask to keep it.
- **Still wrong after three tries:** take the best one, and put the real label over it in Photopea. The label must be right, how it got there doesn't matter.

The last part, "The studio", stays the same for the whole range. That is why the shop looks like one shop.

**Next:** put it into [a scene](product-scene.md).
