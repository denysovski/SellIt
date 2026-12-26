# Writing for Nano Banana

Nano Banana is Google's image model. How to reach it for free is in `connectors/README.md`. This page is about what to write.

## The order
Write it as a photographer's brief, in whole sentences, not as a list of keywords.

1. **What the picture is for.** "A 4:5 Instagram post for a small coffee brand."
2. **The subject**, exactly: material, size, colour, state.
3. **What happens.** One action.
4. **Where.** Place, surface, hour of the day.
5. **How it is framed.** Distance, angle, what is cut off, where the empty space is.
6. **The light.** Direction, hard or soft, colour, what the shadow does.
7. **The camera or the technique.** 85 mm lens, film, screen print.
8. **The small accident** that makes it real (`psychology/IMAGES.md`).
9. **What stays the same** and what must not appear.

Use HEX for colours. Write the ratio. Write exact text in quotation marks, with the typeface described, and check every letter.

## With your own photos
You can give up to 14 pictures. Say what each one is for, otherwise it mixes them.

> Image 1 is the product. Keep its shape, proportions, label, colours and every word on it exactly as they are.
> Image 2 is only for the light and the mood. Take nothing else from it.
> Image 3 is the layout: same angle, same distance, same empty space.
> New scene: …

Google describes the same pattern: the pictures, their relationship, then the new scene.

## Changing one thing
Don't write the whole prompt again. Say: `Change only the background to #C9DDE8. Keep the cup, its position, the light and the
shadow exactly as they are.` Four or five changes in, quality drops: go back to the original and put all the changes in at once.

## The paragraph that holds a campaign together
Write once and paste to the start of each prompt:

> **Look of this campaign.** Hard midday sun from the upper left, sharp diagonal shadows. Background pale blue #C9DDE8. The only
> strong colour is orange #F26A21, on the product. Shot from slightly above on 35 mm film with fine grain. Lots of empty space. No
> other text, no logos, no props that are not named.

## When it goes wrong
- **Plastic skin:** delete "realistic, beautiful, perfect", add pores, redness, one accident.
- **Wrong label:** give a sharper photo of the label alone as another picture and say so. Still wrong? Generate without it and
  put the real label on afterwards.
- **Too many things:** name the only objects allowed. "Only the cup and its shadow."
- **Always in the middle:** give the place in thirds and per cent.
- **Looks like everything else:** you described a mood. Describe a place, an hour and a material.
- **Broken text:** leave the text out and set it with `tools/make-posts.mjs` (template `photo`).

Sources: [Google, prompting tips](https://blog.google/products/gemini/prompting-tips-nano-banana-pro/),
[Google DeepMind, prompt guide](https://deepmind.google/models/gemini-image/prompt-guide/).
