# From a brief to a campaign

Nine steps, in this order. **No step is optional and none may be done "in your head".** Each one ends with
something written in the project's `CAMPAIGN.md` (copy it from `templates/campaign/`). The next step starts only
when the previous one has its proof. If a step does not apply, write one sentence why.

Why so strict: a campaign almost never fails because of one ugly picture. It fails because nobody decided who it is
for, so every picture says something else.

## 1. Know the product
Read the website, the photos and the answers from `workflow/INTAKE.md`.
**Proof:** the product in one sentence, the price, and a list of facts with the place each one comes from.

## 2. Choose one buyer and one moment
Use `psychology/BUYERS.md`.
**Proof:** one person, the moment they need this, what stops them, and what they use today.

## 3. Write the one promise
What changes for that person, in under twelve words, and the fact that proves it. A promise without a fact goes back
to step 1.
**Proof:** the promise and its fact, side by side.

## 4. Name the campaign and write the hooks
At least ten hooks from at least five of the ways in `ads/HOOKS.md`. Read them aloud. Keep the three that only this
product could say.
**Proof:** the ten, and why the three stayed.

## 5. Choose the look
One style, from `styles/README.md` or from the brand's own guidelines, and one sentence on why it fits the buyer.
Write the light, the colours in HEX, the surface, the distance of the camera and what is never in the picture. This
paragraph goes word for word into every prompt; that is what keeps nine pictures looking like one campaign.
**Proof:** the paragraph.

## 6. Plan the posts
Nine posts from `images/ONE-PHOTO-NINE-POSTS.md`: pictures, words and quiet ones alternate. For each: its job, hook,
picture, caption, call to action, format.
**Proof:** the nine lines.

## 7. Make them
- A website or an app: `tools/make-posts.mjs` with a real screenshot. Never let an image model redraw an interface,
  it invents buttons and misspells the text.
- A product: prompts from `images/PROMPTS.md`, made for free in the Gemini app (`connectors/README.md`).
- Words are always set afterwards by the tool, not by the image model, whenever the exact spelling matters.
**Proof:** the files.

## 8. Check every single picture
Open each one at full size and go through `images/CHECK.md`. Then look at it 200 px wide. Fix, do not explain.
**Proof:** each file with "passed" or what was fixed.

## 9. Hand it over
Pictures in every size, captions, alt texts, what has to be labelled as made with AI (`ads/LEGAL.md`), the order of
posting and what to test first (`ads/TESTING.md`).
**Proof:** the folder, and a short message to the person saying what still needs them.

## When someone asks for only one post
Do steps 2, 3, 7 and 8. Ask nothing that the picture already shows.
