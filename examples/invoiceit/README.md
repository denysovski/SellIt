# Example: nine posts for InvoiceIt

[InvoiceIt](https://denysovski.github.io/InvoiceIt/) is a free invoicing tool for web developers and designers. All nine posts were made from
three real screenshots with `tools/make-posts.mjs`, without any image model.

![Nine posts next to each other](posts/grid.png)

**Buyer and moment.** A designer who finished a project on Friday and still hasn't sent the invoice.

**What stops them.** It is boring, and they are afraid of getting the legal part wrong.

**Promise.** Send it today and it will look like your work. *Proof: five designs, and a check of the Czech legal details before export.*

**Name.** *Go on. Send it.*

**Look.** Coal black and paper, one orange, the real screens, big quiet type.

**Why this order.** Every row has one quiet post. The price is in the middle, because it is the best news. Each picture shows only the part its sentence is about.

The customers and sums on the screens are sample data. The captions in [`posts/captions.txt`](posts/captions.txt) are in Czech, the pictures in English.

Make them again: `node ../../tools/make-posts.mjs campaign.json`
