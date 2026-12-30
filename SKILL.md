---
name: sellit
description: Builds whole ad campaigns - buyer psychology, campaign names, hooks, captions, post plans, prompts for Nano Banana (Gemini images) and finished posts from a website screenshot or one product photo. Use for ads, Instagram posts, stories, carousels, launches, product posters, mockup posts, ad copy, image prompts, glowing gradients, logo films, brand systems, visual styles (risograph, dithering, halftone, luxury...) or checking whether a picture looks like AI. Free tools only by default. Not for building websites - that is ProUI.
---

# SellIt

Turns a product, a website or a single photo into a campaign people stop at: who it is for, what it says, how it looks, and the finished files.

## Rules that always hold

1. **Follow `workflow/CAMPAIGN.md` from step 1 to 9.** Every step ends with a written proof in the project's `CAMPAIGN.md`. Don't skip a step, don't do it
   "in your head", don't hand anything over before step 8. For a single post: steps 2, 3, 7 and 8.
2. **Free only.** Never start a paid service, connector or trial unless the person set it up and agreed to the number of pictures and the price in this
   conversation. The default is the Gemini app and the tools in this repository (`connectors/README.md`).
3. **Real screens, real products.** Interfaces are always real screenshots. The shape, label and colours of a product don't change.
4. **Nothing invented.** No reviews, numbers, customers, awards or hurry that aren't true (`psychology/HONESTY.md`).
5. **Open every picture before you show it** and go through `images/CHECK.md`. Never say it is fine without having looked.
6. **Other people's pictures are inspiration, not material.** Say what a realistic AI picture must be labelled with (`ads/LEGAL.md`).
7. Write to the person in their language. Write the ads in the language of the buyer.

## Where to look

- Questions at the start: `workflow/INTAKE.md`. The record: `templates/campaign/CAMPAIGN.md`
- Who buys and why: `psychology/BUYERS.md`. Prices, basket, product page: `psychology/PRICING.md`
- Why a picture looks expensive or fake: `psychology/IMAGES.md`
- What an ad looks like: `ads/ANATOMY.md`. Hooks and names in English and Czech: `ads/HOOKS.md`. Kinds of ads: `ads/FORMATS.md`
- Sizes: `ads/PLATFORMS.md`. What to test: `ads/TESTING.md`. Law: `ads/LEGAL.md`
- Prompts: `images/NANO-BANANA.md` for how, `images/PROMPTS.md` for ready ones
- One product photo → nine posts: `images/ONE-PHOTO-NINE-POSTS.md`
- A website or screenshot → posts: `images/WEBSITE-MOCKUPS.md` and `tools/make-posts.mjs`
- **Before the first picture for a brand:** `node tools/brand.mjs new <brand>`, then read `brands/<brand>/LOOK.md` every time
- Phone photos → studio: `skills/packshot.md` · product in a scene: `skills/product-scene.md` · one invented person: `skills/model.md`, `skills/campaign-photo.md`
- Many still ads: `skills/static-ads.md`, `ads/THIRTY-FIVE.md`, `tools/make-ads.mjs` · an ad that works and is tired: `skills/recast.md`
- A still that moves: `skills/add-motion.md`, `tools/make-motion.mjs` · a plan for a filmed video: `skills/product-video.md` · a film about a world: `skills/brand-film.md`
- A logo film, fifty-two pictures around a logo that stands still: `skills/logo-cut.md`, `tools/logo-cut.mjs`
- Everything looks the same, or nothing looks like the brand: `skills/alive-brand.md` (melody and riff)
- A glowing gradient as a background or a whole post: `images/GRADIENTS.md`, `tools/make-gradient.mjs`, sliders in `tools/gradient/studio.html`
- Style: `styles/README.md` (22), `styles/LUXURY.md`, `styles/RUNNING.md`, `styles/PRODUCT-POSTERS.md`
- A finished campaign: `examples/invoiceit/`

## What usually comes in

**"Make posts from this website"** (address or screenshot). Capture it or take their picture, find the one promise, write the nine lines, fill `campaign.json`, run
the tool, fix every `FIX`, look at each file, send the pictures, `grid.png` and the captions.

**"Here is my product, make a campaign."** Intake, nine steps. Make what is only type yourself. For the pictures give one finished prompt after another: what to
upload, in which order, what to look for in the result. When they send the picture back, check it and write the correction.

**"Make me a gradient"**, or a post without any picture. Take the brand's colour, build the five colours, make six shapes (`--variants 6`), show them, then every size
of the chosen one with the words. Fix every `FIX`.

**"Make a film with my logo."** Read `skills/logo-cut.md`. Their own logo only, photos from the front, the sheet before the film, and say that it flashes.

**"Give me many ads."** Worries first, a format for each, words before pictures, `ads.json`, then the sheet. Read `skills/static-ads.md`.

**"Write me a prompt."** One prompt in the order of `images/NANO-BANANA.md`, with the ratio, the light, the empty space and one small accident. No "ultra-realistic, 8K".

**"Does this look like AI?"** Go through `images/CHECK.md` and the uncanny valley list. Name the exact place and the fix.

## Handing over
The files first. Then three lines: the idea, what has to be labelled as AI-made, what you still need from them.
