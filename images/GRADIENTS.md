# Gradients that glow

A light behind ribbed glass. It stops the thumb, needs no photo, and takes the colour of any brand. After a tutorial by [lusi.uxui](https://www.instagram.com/p/DhaUn3YAzOu/) in Figma; here it is a tool, on your computer, for free.

![Eight ready colour sets](gradients.jpg)

## Make one

By hand, with sliders: open `tools/gradient/studio.html` in a browser. Drag the light, change the five colours, save a PNG in the size of the post.

Or let the tool do every size at once:

```bash
node tools/make-gradient.mjs --preset ember --out out
node tools/make-gradient.mjs --preset cobalt --variants 6 --size feed            # six shapes to choose from
node tools/make-gradient.mjs --preset moss --title "New: pear" --text "In shops from Monday" --picture bottle.png
node tools/make-gradient.mjs --colors "#04121f #0b3b5c #1377a8 #5cc3d6 #e6fbf2" --title "Swim before work" --logo logo.svg
```

Sizes: `feed`, `square`, `story`, `link`, `pin`, `slide`. In a story the words stay clear of the app's own buttons. The tool measures how readable the words are and says `FIX` when they are not.

## Why it glows

**Dark, vivid, light, in this order.** Five colours of one family: the field nearly black, a deep shade, the full colour, a lighter and warmer one, a small bright core. The eye knows this order from glowing metal and believes it. The same colours in another order are only a colourful stain.

- **The core is small,** under a tenth of the picture. It says where to look first, so put the product in front of it.
- **The words stand on the dark side.** White words on a yellow core cannot be read in the sun.
- **Two hues that are neighbours** (red and orange, blue and turquoise). Red and green in one light turn to mud.
- **Light field** (`peach`) for food, children, spring. Then the words are dark.

## Which one for what

- **ember**: sport, health, food with fire, winter · **dusk**: evenings, music, travel, perfume
- **cobalt**, **tide**: software, water, money, sleep · **steel**: tools, cars, men's care, technology
- **moss**: drinks, plants, natural care · **orchid**: beauty, fashion, parties · **peach**: bakery, children, spring

Better than a preset: take the brand's colour as the third one and build the other four from it. Darker twice, lighter and a little towards yellow twice.

## In a campaign

- **One gradient, many posts.** Same colours, another shape for each (`--variants`). In the profile it reads as one series.
- **Three kinds in turn:** only light and three words, the product in the light, a real photo in the same colours.
- **A carousel:** the light moves from card to card. Same seed, `--glow ".2 .4"`, `".5 .4"`, `".8 .4"`.
- **Not on everything.** After about nine posts people stop seeing it. Then keep the colours and change the style.
- It is drawn by code, not by AI, so it needs no AI label (`../ads/LEGAL.md`). A product in it must be a real photo with the background removed.

## In Figma, by hand

1. A frame in the darkest shade.
2. A thick squiggle with the pencil, stroke about 100, round ends, in the full colour.
3. Three copies, each a bit higher and lighter.
4. Select all, layer blur, until no edge is left.
5. A light grey rectangle over it at 20 %, effect Glass: refraction 100, depth 100, frost 4.
6. Pattern refraction: lenticular, strength 50, softness 0, angle 0°.

## A prompt for Nano Banana

When the glass should be real and the product behind it:

> A single glowing light in deep red, orange and a small yellow core, seen through a sheet of vertical ribbed glass that fills the whole frame. The product from Image 1 stands in front of the glass, sharp, lit from behind by the glow, label unchanged. The lower left third stays nearly black and empty for a headline. Shot on a 50 mm lens, a few dust specks and one faint fingerprint on the glass. 4:5.

## Check

- [ ] Small as a stamp it still has one clear light.
- [ ] The words can be read outside, at half brightness.
- [ ] No stripes in the dark part after the app has compressed it. If there are, post it as PNG.
- [ ] The colours are the brand's, not the preset's.
