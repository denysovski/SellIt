# Getting to Nano Banana

SellIt uses the free way by default and never turns on a paid one by itself. Checked in December 2026; limits and prices change.

## Free: the Gemini app
Any Google account can make a limited number of pictures a day at [gemini.google.com](https://gemini.google.com). The Pro model is limited or needs
a paid plan; the ordinary one is enough for posts.

1. Claude writes the finished prompt, with what to upload and in which order.
2. You upload the photos, paste the prompt and download the result. If Claude may use your browser and you are signed in, it can do these clicks for
   you; you sign in yourself.
3. You send the picture back. Claude checks it (`images/CHECK.md`), writes the correction, and sets the words with `tools/make-posts.mjs`.

When the day's limit is used up, continue with the posts that need no generated picture: words, facts, screens, price.

## Paid: directly from Claude
There is **no free tier in the API for the Nano Banana models**, so a connector always costs money. Roughly 0.13 dollars per picture for Nano Banana Pro
(`gemini-3-pro-image`), 0.24 in 4K, and about 0.03 for Nano Banana 3 (`gemini-nano-banana-3`).

If you decide to do it one day, there are open-source MCP servers, for example
[ConechoAI/Nano-Banana-MCP](https://github.com/ConechoAI/Nano-Banana-MCP). They were not tested as a part of SellIt: read the code first. The key goes in
an environment variable on your computer, **never in a chat and never in this repository**, with a spending limit set in Google Cloud.

**Rule for the agent:** use a paid connector only when the person has set it up and has agreed, in this conversation, to the number of pictures
and the price.

## Other free help
- [Photopea](https://www.photopea.com): photo editor in the browser.
- [Google Fonts](https://fonts.google.com): fonts with a licence for advertising.
- [Unsplash](https://unsplash.com) and [Pexels](https://www.pexels.com): photos that can be used commercially; check the people and brands in them.
- Your phone and a window. It beats all of the above.
