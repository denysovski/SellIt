[All ways](README.md) · [A brand that feels alive](alive-brand.md) · [Add motion](add-motion.md) · [Example](../examples/logo-cut/film.json)

# Logo cut

**The logo never moves. The world changes around it.** Fifty-two pictures in seven seconds, a cup, a billboard, a bottle, and in all of them the logo stands in the same spot and has the same size. Then five seconds of calm. After a film and tutorial by axln.studio (December 2026); the tool is our own code.

It says one thing: this mark belongs everywhere. Good for a new logo, a launch, the end of a portfolio, a pinned post.

<img src="../examples/logo-cut/sheet.jpg" width="100%" alt="All fifty-two frames of a logo film for BrandIt in blue, black and white">

## You give
- **Your own logo as SVG.** Never somebody else's.
- **One main colour.** Black and white come by themselves.
- **12 to 20 photos of things that face you.** Flat, from the front, not from the side: a cup, a sign, a T-shirt, a tote bag, a screen, a bus stop, a book, a coin. Free ones: Unsplash or Pexels, search for "front view" or "mockup". No other brand on them, no faces.

## Claude does

**1. Looks at every photo and finds the place for the logo.** `--find` lays a ruler over it.

```bash
node tools/logo-cut.mjs film.json --find mug.jpg
```

**2. Writes `film.json`.** `x` and `y` say where in the photo the logo belongs, `w` how much of the photo's width it covers there. The tool then moves **the photo**, not the logo.

```json
{
  "logo": "logo.svg", "colour": "#2f5bff", "size": "story", "title": "BrandIt",
  "pictures": [
    { "file": "mug.jpg", "x": 0.52, "y": 0.64, "w": 0.3 },
    { "file": "box.jpg", "x": 0.5, "y": 0.6, "w": 0.42, "turn": -4 },
    { "file": "moon.jpg", "x": 0.4, "y": 0.45, "w": 0.32, "colour": "grey" }
  ]
}
```

**3. Makes the sheet and looks at every frame.** Fixes every `FIX`, and every photo where the logo floats beside the thing instead of sitting on it.

```bash
node tools/logo-cut.mjs film.json --sheet sheet.jpg
node tools/logo-cut.mjs film.json --out film.mp4
```

## What the tool does by itself
- **A photo is too short:** its last row of pixels is pulled out and blurred.
- **A photo is crooked:** `turn` straightens it. A side view can't be saved, take another.
- **Colour:** the main colour of the photo becomes yours, the rest turns black and white. Wrong thing coloured? `"hue": 20` names the colour to replace, `"colour": "grey"` leaves it without.
- **Lines from the logo:** it measures the circles, corners and edges of your own mark and draws them as circles, rings, points, angles and a grid. Only from an SVG.
- **Negative:** one photo gives two frames. If the logo gets lost in it, it is left out.
- **Rhythm:** two frames for a picture at the beginning, thirteen at the end, every cut on a part of the beat. `"bpm"` and `"sound"` for your own music, only music you may use. Otherwise it clicks quietly.
- **The end:** the lines draw themselves around the logo and leave, the name lands.

More: `count`, `end` (seconds), `logoWidth`, `endGround`, `keepColours`, sizes `story`, `feed`, `square`, `wide`.

## It flashes
**That can hurt people with photosensitive epilepsy.** Say it in the caption ("fast flashing pictures"), and never let it start by itself on a website or a screen in a shop. For those: `"calm": true`, eighteen pictures, at most about two a second, no negatives. It is still a good film.

## The prompt

```text
Make a logo film with SellIt (skills/logo-cut.md).
Logo: <file, SVG>. Main colour: <#hex>. Name at the end: <name>. For: <story, feed, website>.
Photos are in <folder>. Go through every one: is it from the front, is there no other brand, where exactly
does the logo belong. Tell me which to leave out and what kind of things is still missing.
Then film.json, the sheet, look at every frame, repair, and only then the film.
```

## Check
- [ ] Put two frames over each other: the logo is in the same place to the pixel. (The tool does it, a film cut by hand often doesn't.)
- [ ] The logo sits **on** things, not in front of them.
- [ ] No other company's name in any photo, and you may use every one of them.
- [ ] The last picture stands long enough to read the name.
