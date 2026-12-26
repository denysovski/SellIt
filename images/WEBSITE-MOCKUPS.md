# From a website to posts

You send a picture of a website, or its address, and get posts you can show people.

## The one rule
**The interface is always the real screenshot.** Image models redraw it: letters change, numbers stop adding up, buttons move.
The model may make the scene around it, never the screen.

## The free way, on your computer
```bash
npm i playwright && npx playwright install chromium
node tools/make-posts.mjs --capture https://your-site.com --out shots
cp templates/campaign/campaign.json .
node tools/make-posts.mjs campaign.json
```
It makes every post in four sizes, the preview of the profile grid and a file with the captions. It also checks itself: text that runs off, is
covered, too small, or sits under the buttons of Stories is reported as `FIX`.

**Templates:** `browser` the page sliding in from below · `phone` one phone · `duo` both · `tilt` the page lying in space · `detail` one part,
very large · `words` only a sentence · `facts` · `offer` the price · `photo` your picture with words over it.

If you only have one screenshot, set it as `desktop` in `shots` and use `browser`, `tilt` and `detail`.

## What to show
- **Zoom in.** A whole page on a phone is unreadable. Show the one part that the sentence is about.
- **Fill it with believable data.** Not "Lorem" and "$0.00". Names that aren't real people, sums that add up.
- **Hide** private data, browser bookmarks, cookie bars and test buttons.
- **Let the edge cut it.** A screen that leaves the frame looks bigger than one that floats in the middle.
- **One screen per picture.** Two only to say "it works on both".

## A scene around the screen, with Nano Banana
> Image 1 is a photo of a laptop with an empty, plain green screen. Make a 4:5 photograph: the laptop stands on [an oak table by a window],
> late morning, a half-drunk coffee on the left, a cable that isn't tidy. Seen from the front, slightly above. The screen stays plain
> green #00FF00, completely flat, with no reflections and all four corners visible.

Then put the real screenshot over the green in any photo editor (Photopea is free, in the browser). That keeps every letter right.
