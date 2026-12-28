[Nine ways](README.md) · [Model](model.md) · [Recast](recast.md)

# Campaign photo

**Your person, your product, any place.** A campaign picture is three separate choices: where, who, what. Make each on its own, then put them together.

## You give
1. **The place:** a picture with the crop, light and energy you want. A track in the morning, a hotel lobby, a tram. The person in it will go. If it isn't yours, use its description ([why](product-scene.md#whose-picture-is-it)).
2. **The product:** packshot, and one photo of how it looks when it is worn or held.
3. **The model:** portrait and figure from [Model](model.md).
4. **The model already wearing it:** made in a step before, on a grey wall. This is the step most people skip, and then the buttons move.

## Claude does

**First, dressing on the grey wall.**
> Image 1 and 2 are the same person. Image 3 is the jacket. The same person wears it, standing straight on, plain light grey wall. The jacket: cut, colour, length, buttons, stitching and every letter as in Image 3. It falls naturally, a small fold at the elbow. The left sleeve is pushed up a little.

Check it against the real thing: shoulder seam, length, where the pocket sits. **If the real jacket doesn't sit like that, the picture is a lie about the product.** Correct it here, not later.

**Then, four pictures, always in this order.**
> Image 1 is the scene: take the place, the crop, the light and the energy. Image 2 is the product. Image 3 is the person's face. Image 4 is the same person wearing the product.
> New photograph: the person from Images 3 and 4 in the scene of Image 1, in place of the person there. Keep the face from Image 3. Keep the clothes from Image 4. The light on them is the light of the place. [They have just stopped running and look back over the shoulder.] Not looking at the camera. One thing is not perfect: [a shoelace is open].

**Check:** face, hands (count), clothes against the real product, light from the same side, feet that touch the ground.

**Keep:** `node tools/brand.mjs keep <brand> campaign <product>-<place> result.png --prompt prompt.txt`

## So that it doesn't look like a catalogue
- Somebody is doing something. Standing and smiling is a catalogue.
- The product is not in the middle and not turned to us. We find it.
- A series is three pictures: far, near, only the thing. The same light in all of them.
