# Nine ways of working

These follow the ideas in **Joey Mulcahy's** [Complete Claude Skill Bank](https://joeymulcahyguides.notion.site/the-complete-claude-skill-bank).
He runs them as Claude skills connected to a paid image and video service. Here they are written again, in our own words, so that they work
**for free**: Claude thinks, writes and checks, the Gemini app makes the pictures, and the tool in this repository sets the type. For his
original skills, go to him.

For all nine: the paragraph about the look of the campaign comes first, every result goes through `images/CHECK.md`, and nothing is overwritten.
Save versions as `name-v1`, `name-v2`.

## Phone photo to studio shot
**What it's for.** Clean pictures for a shop when you only have photos from a phone.

**How it works.** You take three or four photos by a window: front, side, label, detail. Claude looks at them, writes down what must not change (shape,
proportions, colours in HEX, all text) and then writes the prompt.
1. *On its own:* plain background, soft light, a contact shadow, the product at 80 % of the height.
2. *From above:* product laid flat, with even light and space around it.
3. Compare with the real photo, letter by letter.

> Image 1–3 show one product from different sides. Make one studio photograph of it, straight on, on plain #F4F4F2. Soft light from the upper left, a
> small natural shadow where it touches the ground. Keep the shape, proportions, colours and every letter. Remove dust and the background, not
> the real texture of the material.

## Product in a scene you like
**What it's for.** You found a composition that works and want your product in it.

**How it works.** Picture 1 is your product, picture 2 the composition, picture 3 (if you want) only the light. The model replaces the object and
keeps the angle, crop and light. Default ratio 3:4 or 4:5.
1. Claude describes the composition in words: angle, distance, where the space is, where the light comes from.
2. It writes the prompt "Swap the product, keep the picture" from `images/PROMPTS.md`.
3. If the composition belongs to someone else, use the **description only**, not the picture, and change the place and colours.

## Still ads from formats that work
**What it's for.** Many different ads quickly, without starting from nothing.

**How it works.**
1. Choose five formats from `ads/FORMATS.md` that answer five different worries of the buyer.
2. For each: what is seen first, the hook, the fact, the picture.
3. Pictures from the Gemini app without text, words with `tools/make-posts.mjs`.
4. Put all five side by side. Two that say the same are one.

## A model who stays the same
**What it's for.** One invented person through the whole campaign, without paying for a photo shoot.

**How it works.** The face first, then the body.
1. Fill in: age (always clearly an adult), features, skin with its small flaws, hair, build, the way they stand. No famous people, no "looks like".
2. **Portrait:** plain grey background, even light, no make-up look, no smile.
3. **Whole figure:** made *from the portrait*, in plain clothes, from the front.
4. Keep both in `brand/models/<name>/` with the description. From now on they go into every prompt as pictures 1 and 2.

It is an invented person in a realistic picture, so it has to be labelled (`ads/LEGAL.md`). Never present them as a customer.

## The model with the product
**What it's for.** Clothes, jewellery, anything worn or held.

**How it works.** Four pictures with four roles: *1 the face, 2 the figure, 3 the product, 4 the pose.*
> Image 1 and 2 are the same person: keep the face and the body. Image 3 is the jacket: keep the cut, colour, buttons and stitching. Image 4 is only for the
> pose and the crop. New photograph: …

Check how the clothes hang at the shoulder, wrist and waist, and whether the real product fits like that. If it doesn't, the picture misleads.

## A picture that moves
**What it's for.** A Reel out of a finished post.

**How it works for free.** Subtle movement is enough: a slow zoom, steam, a line of text that arrives. Two free ways:
- **CSS and a recording.** Claude makes the post as a web page with the movement and films it into MP4 on your computer with Playwright and ffmpeg.
- **CapCut or the editor in Instagram**, from the still picture and the words as a separate layer.

Write the movement like this: what moves, which way, how fast, and what stands still. "The camera moves 5 % closer over six seconds. Only the steam moves."
Generated video usually costs money, so it isn't a part of the free way.

## The same idea, another cast
**What it's for.** An ad that worked and is getting tired, or another country.

**How it works.** The promise, the composition and the rhythm stay. Exactly one thing changes:
- *another person* (age, style), or
- *another place* (kitchen → tram, Prague → Lisbon), or
- *another product* of the same brand.

Make three, publish all of them, keep the one that works. For another country change the money, the plug sockets, the number plates and the food too.

## A short product video, filmed by you
**What it's for.** Reviews, unboxing, trying on, a day with it, only sounds. People trust a phone more than a studio.

**How it works.** Claude writes the plan second by second and you film it.
1. Choose the kind and write one sentence about what the person should believe at the end.
2. The plan: `0–2 s` the moment that stops the thumb, `2–6 s` what it is, `6–15 s` it does the thing, `15–20 s` the doubt and its answer, `20–23 s` what now.
3. For each part: what is in the picture, what is heard, what is written.
4. If a video inspired you, take the place, the speed and the order. Not the person and not their words.

An invented person must not pretend to be a satisfied customer. If you were paid, say so.

## A film that builds a world
**What it's for.** A launch, or a brand that sells a feeling.

**How it works.** Decide first: *world* (nobody explains anything, the product appears in the last quarter) or *selling* (the product from the first second).
1. One product photo, one board with 20 pictures, two sentences about the feeling.
2. Claude takes from the board only what repeats: light, colours, materials, speed.
3. It writes six to eight shots of two to four seconds: what is in it, how the camera moves, what is heard, how it goes into the next one.
4. For free: make each shot as a still picture and join them with slow movement and sound. Or film it with a phone, the plan is the same.
