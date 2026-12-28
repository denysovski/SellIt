[Nine ways](README.md) · [Packshot](packshot.md) · [Prompts](../images/PROMPTS.md)

# Product in a scene

**You saw a picture and thought: that, but with ours.** A bottle in a hand on concrete, a jar against a sunlit wall. The scene stays, the product changes.

## You give
- **The scene:** a picture whose angle, crop and light you want. What product is in it doesn't matter.
- **The product:** its [packshot](packshot.md) and one photo from the angle the scene needs.
- **The light, if you want another one:** a picture with only the mood you like. This is the strongest trick on this page: the same scene in morning sun and in a dark bar are two campaigns.
- **Notes:** "quieter background", "a softer shadow".

## Whose picture is it
If the scene is **yours**, use the picture. If it is **somebody else's**, Claude describes it in words, and only the words go on: distance, height of the camera, where the object is, where it is empty, where the light comes from, what the surfaces are. Then change the place and one more thing. What remains is a composition, and nobody owns those.

## Claude does
1. Describes the scene in five lines: camera, place of the product, empty space, light, surfaces.
2. Compares the shape of the old object with yours. A tall bottle doesn't fit where a flat tin was: then the crop or the hand must change, and Claude says so **before** the first try.
3. Writes the prompt. Each image has one role.

> Image 1 is the scene. Image 2 is my product, Image 3 the same product from the side. Image 4 is only the light. Make Image 1 again, with my product in the place of the [glass jar].
> **Keep from Image 1:** camera angle, crop, surfaces, the hand and its position.
> **Take from Image 4:** direction, warmth and hardness of the light, nothing else.
> **My product:** shape, size, colours and every letter as in Images 2 and 3. It is [18 cm] tall, about [one and a half times] as tall as the jar was. The hand closes around it naturally.
> New shadow and reflections that belong to its shape. The upper third stays empty.

4. Checks scale (does the hand fit?), contact (does it stand or float?), light (same side on the product and on the place?), and the label.

**Shape of the picture:** 4:5 for the feed, 3:4 if it also goes to a shop, 9:16 for stories, 16:9 for a website. Choose before, not by cutting afterwards.

**Keep:** `node tools/brand.mjs keep <brand> scenes <product>-<place> result.png --prompt prompt.txt`

## When it goes wrong
- **The product looks pasted in:** the shadow is missing or too sharp. Ask only for that: "Keep everything, add the soft contact shadow and a reflection of the wall in the glass."
- **It kept the old label:** say what was on the old object and that it has to go.
- **The place changed too:** you asked for two things. Do the product first, the light in a second step.
