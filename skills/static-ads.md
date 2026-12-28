[Nine ways](README.md) · [35 formats](../ads/THIRTY-FIVE.md) · [Kinds of ads](../ads/FORMATS.md) · [Testing](../ads/TESTING.md)

# Static ads

**Many different ads in an evening, not one ad in many colours.** Joey's way is to take formats that already work and build them again with your product, your look and good words.

## What a format is
Not a layout. A format is **a way of thinking the person already knows**: a list of signs, a receipt, a ranking, a note on a wall. They understand it before they read it, so all their attention goes to what it says.

## Claude does
1. **Collects the worries** of the buyer (`psychology/BUYERS.md`): too expensive, not for me, does it work, will it fit, what if not.
2. **Gives each worry a format** from [the thirty-five](../ads/THIRTY-FIVE.md). Price: receipts or a number. "Not for me": *not for everyone* or a list of signs. "What is it": a search, two circles.
3. **Writes the words first,** without any picture. One sentence that could stand alone, at most twelve words more.
4. **Builds it.** Formats made of type, with your product cut out:

```bash
node tools/make-ads.mjs --formats                 # twelve ready ones and what they need
node tools/make-ads.mjs ads.json --out ads        # all of them, and one sheet to compare
```

![Twelve formats for an invented drink](../examples/formats/sheet.jpg)

Formats that need a photo: the picture from [a scene](product-scene.md), the words with `tools/make-posts.mjs`.

5. **Puts all on one sheet.** Two that answer the same worry are one. The one you would send to a friend goes out first.

## Take over an ad that worked
Yours or somebody else's: write down what is seen first, how much is empty, what the words do and which worry it answers. Close the original. Build it from the notes. If somebody would recognise the original, start again.

## Rules
- One ad, one thing. If it needs "and", it is two ads.
- Numbers only with a source. The tool stops without one.
- Don't dress an ad up as something it isn't: no invented news, no invented chat, no buttons that don't work, no notification that looks real. Meta takes such ads down, and people remember who fooled them.
- Five different ones teach you more than twenty similar ones ([testing](../ads/TESTING.md)).
