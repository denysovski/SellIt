# SellIt

A skill for Claude that turns a product, a website or a single photo into a whole ad campaign: the idea, the name, the hooks, the pictures and the finished posts.

![Twelve of the twenty-two styles](styles/img/all.jpg)

## What it does

- **Finds the reason to buy.** Who it is for, what stops them, and one promise that can be proven.
- **Writes it.** Campaign names, hooks and captions, in English and in Czech, without the words every AI uses.
- **Makes posts from a website.** Give it an address or a screenshot, get nine posts in four sizes. On your computer, for free.
- **Makes glowing gradients.** Backgrounds and finished posts in every size, in the colours of the brand, without a photo.
- **Directs the pictures.** Prompts for Nano Banana that say what makes a picture look expensive and what gives it away as AI.
- **Checks itself.** Hands, labels, shadows, spelling, text under the buttons of the app, what has to be labelled as made with AI.

## An example

Nine posts for [InvoiceIt](https://denysovski.github.io/InvoiceIt/), made from three screenshots. [How it was done](examples/invoiceit/README.md).

<img src="examples/invoiceit/posts/grid.png" width="560" alt="Nine InvoiceIt posts in a profile grid">

## How to use it

**In Claude.** Add this repository as a skill, or attach it to a project, and write what you want:

- *Make a campaign for this bottle.* (with a photo)
- *Make posts from my website so that I can show it to people.* (with the address or a screenshot)
- *Write me a prompt for a post in the risograph style.*
- *Does this picture look like AI?*

**The post tool by itself.** Needs Node.

```bash
npm i playwright && npx playwright install chromium
node tools/make-posts.mjs --capture https://your-site.com --out shots
cp templates/campaign/campaign.json .
node tools/make-posts.mjs campaign.json
node tools/make-gradient.mjs --preset ember --title "Doors open at eight"
```

## What it costs

Nothing. The pictures are made in the free Gemini app, within its daily limit, and Claude writes the prompts and checks the results. Connecting Nano Banana directly to Claude
is possible, but Google charges for each picture, so SellIt keeps it off. [Details](connectors/README.md).

## What is inside

- [`workflow`](workflow/CAMPAIGN.md): nine steps from a brief to a campaign, none of them can be skipped
- [`psychology`](psychology/IMAGES.md): why people [buy](psychology/BUYERS.md), [prices](psychology/PRICING.md), white space, the uncanny valley, small imperfections, [what never to do](psychology/HONESTY.md)
- [`ads`](ads/ANATOMY.md): [hooks](ads/HOOKS.md), [formats](ads/FORMATS.md), [sizes](ads/PLATFORMS.md), [testing](ads/TESTING.md), [rules](ads/LEGAL.md)
- [`images`](images/NANO-BANANA.md): [prompts](images/PROMPTS.md), [one photo to nine posts](images/ONE-PHOTO-NINE-POSTS.md), [posts from a website](images/WEBSITE-MOCKUPS.md), [gradients](images/GRADIENTS.md), [the check](images/CHECK.md)
- [`skills`](skills/README.md): nine ways of working, inspired by Joey Mulcahy
- [`styles`](styles/README.md): 22 styles with pictures, prompts and links, plus [luxury](styles/LUXURY.md), [running](styles/RUNNING.md) and [product posters](styles/PRODUCT-POSTERS.md)
- [`tools`](tools/make-posts.mjs): the post maker, the [gradient maker](tools/make-gradient.mjs) and the [style lab](tools/style-lab/README.md)

Websites themselves are the job of its sibling, [ProUI](https://github.com/denysovski/ProUI).

Thanks to [everyone whose ideas it stands on](CREDITS.md).

Made by Daniel Svoboda.
