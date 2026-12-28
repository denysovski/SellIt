[Nine ways](README.md) · [Product video](product-video.md) · [Sizes](../ads/PLATFORMS.md)

# Add motion

**You have good pictures, and the feed wants films.** One still becomes three to twelve seconds. Not a story: one movement, done calmly.

## The free way
Joey sends the still to a video model. We move the picture itself, so **the label cannot melt**. It runs on your computer.

```bash
node tools/make-motion.mjs shot.jpg --move push --seconds 6
node tools/make-motion.mjs place.jpg --product bottle.png --move parallax --title "New: pear" --steam
node tools/make-motion.mjs shot.jpg --move light --sound street.mp3 --size story
```

- **push:** closer. Attention. For one thing on a plain ground
- **pull:** away. "Look where it is." For scenes
- **drift:** slowly up. Lightness. For cosmetics, drinks, light things
- **slide:** sideways. For long things and rows
- **parallax:** the product and the place move differently, so there is depth. Needs the product cut out as PNG
- **light:** the picture stands, a glint passes over. For glass, metal, black on black
- `--steam`, `--grain`: a little air in it

`--amount 6` is how much, in percent. Four to eight is elegant, above ten it is a slide show.

## How to say a movement
Always four things: **what** moves, **where to**, **how fast**, **what stands still.**
- "The camera moves five percent closer over six seconds. Only the steam moves by itself."
- "The product turns a quarter to the right, slowly, and the light runs over the label once."
- Not: "make it dynamic".

**Only a beginning, or also an end?** Movement in nature (steam, cloth, hair) needs only a beginning. When it has to stop at an exact place, because the words come there, decide the end first and move towards it. The tool stands still for the last half second for that reason.

## If you do use a video model one day
Give it the still as the first frame, two photos of the product from other sides so it knows what is behind the edge, and one of the sentences above. Look at the label in every second of the result.

## Check
- [ ] Watched to the end, on a phone, without sound. That is how most people see it.
- [ ] The first second is already a good picture. It is the one that stops people.
- [ ] The words are readable for at least two seconds and out of the way of the app's buttons.
- [ ] Sound is a place (street, kitchen, rain), not music you have no licence for.
