# Eleven ways of working

One page for each. Nine of them follow the ideas of **Joey Mulcahy**, who runs brand creative at 2AM and shared how he does it in his [Complete Claude Skill Bank](https://joeymulcahyguides.notion.site/the-complete-claude-skill-bank). He connects Claude to paid image and video services. Here the same jobs are done **for free**: Claude looks, writes and checks, the Gemini app makes the pictures, and the tools in this repository set the type and add the movement. Everything is written again in our own words.

**Pictures**
- [Packshot](packshot.md): photos from a phone become a clean studio picture
- [Product in a scene](product-scene.md): your product in the picture you wish you had
- [Static ads](static-ads.md): many different ads from formats that work

**People**
- [Model](model.md): one invented person for the whole brand
- [Campaign photo](campaign-photo.md): that person, your product, any place

**Movement**
- [Add motion](add-motion.md): a still becomes a film of 3 to 12 seconds
- [Product video](product-video.md): unboxing, trying on, a day with it, made to look like a person filmed it
- [Brand film](brand-film.md): not the product, but the world it lives in
- [Logo cut](logo-cut.md): the logo stands still, fifty-two pictures change around it

**The brand itself**
- [A brand that feels alive](alive-brand.md): four things that never change, everything else may play

**After it works**
- [Recast](recast.md): the same winning idea with another person, product or place

## What he does and most people don't

Reading his nine together, these are the habits behind them. They matter more than any single prompt.

1. **The brand is described once.** One folder with the look, the product photos and the models. Every way of working reads it, so nobody explains the brand again and everything matches. `node tools/brand.mjs new <brand>`
2. **Look first, then write.** Before a prompt there is a careful description of the product: its form, its material, every word on the label. The prompt is made from that, not from a wish.
3. **One picture, one job.** Each picture that goes in has a role: this is the place, this is the product, this is the face. The order never changes.
4. **What must not change is said out loud,** separately from what may.
5. **The same closing words every time** for light, sharpness and what is forbidden. Only the product part is new, so ten pictures look like one shoot.
6. **Better input beats a better prompt.** When a result is wrong, the first question is not "what do I write" but "which side of the product haven't I shown".
7. **Nothing is overwritten.** v1, v2, v3, each with its prompt. The best is often the second of five.
8. **One result leads to the next.** Packshot, then a scene, then movement. Model, then campaign, then video.
9. **What works is changed, not replaced.** A tired winner gets a new face, not a new idea.

## In what order

For a new brand: folder, packshot of the main product, model if people are needed, three scenes, five static ads, movement on the best two. That is about two evenings.
For a brand that already has pictures: static ads first, then movement on what people liked.

## What it costs

Nothing, within the daily limit of the Gemini app. Joey's own way costs about 0.12 dollars per picture and about 7 dollars for fifteen seconds of film, and it is faster, because Claude presses the buttons. If you want that one day, read [connectors](../connectors/README.md) and set a limit first.
