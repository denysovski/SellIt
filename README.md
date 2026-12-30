<div align="center">

<img src="assets/cover.jpg" width="100%" alt="SellIt: one product, one photo or one website, and a whole campaign comes back. Around it are posts made with it.">

### Ads that people stop at, made with Claude. For free.

[What it makes](#what-it-makes) · [Try it](#try-it) · [Inside](#inside) · [Joey Mulcahy](#where-it-comes-from) · [News](CHANGELOG.md)

</div>

<br>

You have something good and nobody knows about it. SellIt is a skill for Claude that takes your product, your website or a single photo and gives you a campaign: who it is for, what to say, how it should look, and the finished files.

It thinks before it draws. First **why somebody would buy**, then the words, then the picture, then a check whether it is true and readable.

> [!NOTE]
> **It costs nothing.** Claude writes and checks, the free Gemini app makes the photos, and the tools here set the type, the gradients and the movement on your own computer. It never turns on a paid service by itself.

<br>

## What it makes

### Ads from formats people already understand

A receipt, a ranking, two circles, a note on a wall. Twelve of them come out of one file, in your colours and with your product.

<img src="examples/formats/sheet.jpg" width="100%" alt="Twelve ad formats for an invented drink called NOLL: not for everyone, four signs, a price comparison, numbers, two circles, receipts, a ranking, tear-off strips, coming soon, a search, a board with marks and a playlist">

```bash
node tools/make-ads.mjs ads.json --out ads
```

All [thirty-five formats](ads/THIRTY-FIVE.md) and what each does to a person.

<br>

### Posts from your website

Give it an address. It takes the screens, finds the one promise and makes nine posts in four sizes. These are for [InvoiceIt](https://denysovski.github.io/InvoiceIt/), [step by step](examples/invoiceit/README.md).

<img src="examples/invoiceit/posts/grid.png" width="100%" alt="Nine InvoiceIt posts in a profile grid">

<br>

### Light behind ribbed glass

A background or a whole post, in any brand colour, without a photo. With [sliders](tools/gradient/studio.html) or in one line. [How it works](images/GRADIENTS.md).

<img src="images/gradients.jpg" width="100%" alt="Eight glowing gradients behind ribbed glass in eight colour sets">

<br>

### Twenty-two styles

Risograph, dithering, trail blur, embossing. Each with a picture, what it makes people feel, and when not to use it. [All of them](styles/README.md).

<img src="styles/img/all.jpg" width="100%" alt="Twelve of the twenty-two styles">

<br>

### And films out of pictures

A still becomes three to twelve seconds: closer, away, a glint of light, steam over a cup. The label stays exactly as it is, because the picture is moved and not invented again.

```bash
node tools/make-motion.mjs bottle.jpg --move push --seconds 6
```

<br>

### A film around your logo

The logo never moves. Fifty-two pictures change around it, in your colour, on the beat, with lines measured on the mark itself. [How it works](skills/logo-cut.md).

<img src="examples/logo-cut/sheet.jpg" width="100%" alt="All fifty-two frames of a logo film for BrandIt in blue, black and white">

```bash
node tools/logo-cut.mjs film.json --out film.mp4
```

<br>

## Try it

**In Claude.** Add this repository as a skill and write what you want:

```text
Make a campaign for this bottle.                                  (with a photo)
Make posts from my website so that I can show it to people.       (with the address)
Make a film with my logo.                                         (with the SVG and photos)
Our best ad is getting tired. Give me three versions.
Turn these phone photos into pictures for the shop.
Does this picture look like AI?
```

<details>
<summary><b>The tools by themselves</b></summary>
<br>

They need Node, and the film also needs ffmpeg.

```bash
npm i playwright && npx playwright install chromium

node tools/make-posts.mjs --capture https://your-site.com --out shots     # screens of a website
node tools/make-posts.mjs campaign.json                                   # nine posts, four sizes
node tools/make-ads.mjs ads.json                                          # twelve formats
node tools/make-gradient.mjs --preset ember --title "Doors open at eight" # a glowing post
node tools/make-motion.mjs post.png --move push                           # a film
node tools/brand.mjs new river-coffee                                     # one folder for everything about a brand
```

Each one says `FIX` when a word can't be read or something falls out of the picture.

</details>

<br>

## Inside

**[The way through a campaign](workflow/CAMPAIGN.md)**
Nine steps from a brief to finished files. None can be skipped.

**[Why people buy](psychology/BUYERS.md)**
Buyers, [prices](psychology/PRICING.md), why a [picture](psychology/IMAGES.md) looks expensive or fake, and [what never to do](psychology/HONESTY.md).

**[How an ad is built](ads/ANATOMY.md)**
[Hooks](ads/HOOKS.md) in English and Czech, [kinds of ads](ads/FORMATS.md), [thirty-five formats](ads/THIRTY-FIVE.md), [sizes](ads/PLATFORMS.md), [testing](ads/TESTING.md), [law](ads/LEGAL.md).

**[Eleven ways of working](skills/README.md)**
[Packshot](skills/packshot.md) · [product in a scene](skills/product-scene.md) · [static ads](skills/static-ads.md) · [model](skills/model.md) · [campaign photo](skills/campaign-photo.md) · [add motion](skills/add-motion.md) · [product video](skills/product-video.md) · [recast](skills/recast.md) · [brand film](skills/brand-film.md) · [logo cut](skills/logo-cut.md) · [a brand that feels alive](skills/alive-brand.md)

**[Pictures](images/NANO-BANANA.md)**
How to write a prompt, [ready ones](images/PROMPTS.md), [one photo into nine posts](images/ONE-PHOTO-NINE-POSTS.md), [the check](images/CHECK.md) that finds a sixth finger before your customers do.

**[Styles](styles/README.md)**
Twenty-two of them, [luxury](styles/LUXURY.md), [running brands](styles/RUNNING.md), [product posters](styles/PRODUCT-POSTERS.md).

<br>

## Where it comes from

A large part of how SellIt works was inspired by **Joey Mulcahy**. He makes creative for brands at 2AM, and he put the way he does it on the internet for free: the [Complete Claude Skill Bank](https://joeymulcahyguides.notion.site/the-complete-claude-skill-bank). It is worth reading in the original.

**What we learned from him**

- **Describe the brand once.** One folder with the look, the product and the people, which every job reads. That is our [`brand.mjs`](tools/brand.mjs).
- **Look before you write.** His packshot skill first takes the product apart, form, material, every word on the label, and only then writes a prompt. Ours does the same.
- **Give every picture one role.** This is the place, this is the product, this is the face.
- **Change what works instead of replacing it.** He calls it recasting. A tired winner gets a new face, not a new idea.
- **Two kinds of content.** One sells. The other builds a world people want to live in.

**His nine ways, and what became of them here**

- [/Packshot](https://joeymulcahyguides.notion.site/The-Claude-Packshot-Skill-3582b10bd51680fb9589c9e169dbffb5) → [Packshot](skills/packshot.md): from phone photos to the studio
- [/Product-Shoot](https://joeymulcahyguides.notion.site/The-Claude-Product-Shoot-Skill-3262b10bd51680d6ba29e2072a5ba78e) → [Product in a scene](skills/product-scene.md): the scene stays, the product changes
- [Static Ad Workflow](https://joeymulcahyguides.notion.site/The-Static-Ad-Claude-Workflow-3582b10bd5168067b29ac7d8885c7a76) → [Static ads](skills/static-ads.md), [thirty-five formats](ads/THIRTY-FIVE.md) and a tool that builds twelve of them
- [/Model](https://joeymulcahyguides.notion.site/The-Claude-Model-Skill-40f2b10bd516812b86f5dd58f59f95ad) → [Model](skills/model.md): the face first, then the figure from it
- [/Model-Product-Shoot](https://joeymulcahyguides.notion.site/The-Claude-Model-Product-Shoot-Skill-40f2b10bd51681e59ed6dbb956fd2844) → [Campaign photo](skills/campaign-photo.md): place, person and product chosen one by one
- [/Add-Motion](https://joeymulcahyguides.notion.site/The-Claude-Add-Motion-Skill-40f2b10bd5168117815cf805083335f9) → [Add motion](skills/add-motion.md) and a tool that does it without a video model
- [Product Video Workflow](https://joeymulcahyguides.notion.site/The-Claude-Product-Video-Workflow-3662b10bd516816e8ffbf73ed0393acc) → [Product video](skills/product-video.md): the plan to the second, filmed by you
- [Recasting](https://joeymulcahyguides.notion.site/recasting) → [Recast](skills/recast.md): person, product or place, exactly one
- [Cinematic Brand Videos](https://joeymulcahyguides.notion.site/Cinematic-Brand-Videos-w-Seedance-2-5-Node-Based-40f2b10bd516811d8c0dd49302a56b6e) → [Brand film](skills/brand-film.md): the world, not the product

**What is different.** Joey connects Claude to paid models, about 0.12 dollars for a picture and 7 for fifteen seconds of film, and Claude does everything with one command. SellIt takes the longer way that costs nothing: you paste the prompt into Gemini and bring the picture back. All words, prompts and code here are our own. He isn't connected with this project and hasn't checked it.

Others who helped without knowing it, from Kittl to lusi.uxui, are in [CREDITS](CREDITS.md).

<br>

## Honest by default

No invented reviews, numbers or hurry. A number without a source stops the tool. An invented person in a realistic picture is labelled. It isn't only nicer: people buy twice from those who didn't fool them.

<br>

<div align="center">

Websites are the job of its sibling, [**ProUI**](https://github.com/denysovski/ProUI).

Made by [Daniel Svoboda](https://github.com/denysovski)

</div>
