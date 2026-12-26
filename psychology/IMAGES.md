# Why one picture looks expensive and another looks like AI

Five things decide it. They come from a video by **Anne, AI Creative Direction**
([instagram.com/reel/DhS2lDQzlQ5](https://www.instagram.com/reel/DhS2lDQzlQ5/)); the explanations, checks and prompt
lines are written here so that a person, or an AI, can act on them.

## White space
**What it is.** Empty area around the subject that has no job other than being empty. It does not have to be white. A
wall, sky, fog or a plain colour works.

**Why it works.** Space costs money in a shop, a magazine and a gallery, so people learned to read it as confidence. In
experiments with ads by Pracejus, Olsen and O'Guinn (2006) more empty space made a brand look more prestigious, better
made and more trustworthy. The meaning is learned, and it is weaker in some cultures.

**How much.** At least half of the picture. For luxury 70 to 80 %. The product should feel placed, not lost: put it on a
third or exactly in the middle, never "somewhere".

**Say it to the model:** `The bottle fills about 25 % of the frame height, standing in the lower third. Everything above
it is a plain, evenly lit warm grey wall with nothing on it.`

**Check:** cover the product with your thumb. If the rest is still interesting, there is too much in it.

## The one that stands out
**What it is.** The isolation effect, also called the von Restorff effect: among similar things, people remember the one
that is different.

**How to use it.** Change exactly one thing: size (a tiny woman next to a giant perfume bottle), colour (one orange cup on a
blue table), material (an embroidered cap on a polished bear), place (a shoe on a dinner plate). Everything around it has
to agree, otherwise there is nothing to stand out from.

**Say it to the model:** `Everything in the scene is pale blue: the table, the tray, the wall. The cup is the only
orange object.`

**Check:** close your eyes and say what you saw. If you name two things, there is one too many.

## Easy to take in
**What it is.** Processing fluency: when something is easy to see and understand, people like it more and trust it more,
and they don't notice why.

**How to use it.** One subject, one light direction, one background, high difference between the subject and what is
behind it. Repeat the same simple framing across the whole series; the third time, people already know how to read it.

**Say it to the model:** `One subject only. Tight close-up. One soft light from the left. No props, no text, no pattern.`

**Check:** make it 100 px wide. You should still know what it is.

## Almost human: the uncanny valley
**What it is.** The more a figure looks like a person, the more we like it, up to the point where it is *almost* right.
There the feeling drops and turns into unease. A cartoon is fine and a real person is fine; a face that is 97 % right is
not. The dip in the middle is the "valley". People feel it before they can point at the reason.

**Where it shows.** Go through this list on every picture with a person:

- **Skin:** the same smoothness everywhere, no pores on the nose and forehead, no tiny hairs at the jaw, one flat colour.
  Real skin is redder on the nose, ears and knuckles and has a different shine on the forehead than on the cheek.
- **Hands:** five fingers, each with believable joints, nails that point the right way, fingers that press into the thing
  they hold. Fingers that touch without any pressure are the most common mistake.
- **Eyes:** both look at the same point, the reflection sits in the same place in both, the lids cover the top of the iris.
- **Teeth:** separate teeth in a slightly uneven line, not one white strip.
- **Hair:** starts from the skin, single hairs escape, it does not melt into the ear or the collar.
- **Expression:** the mouth smiles and the eyes do too.
- **Weight:** feet stand on the floor, a bag pulls the shoulder down, fabric folds where the body bends.
- **Background people:** the most forgotten. Look at each face there.

**How to avoid it.** Don't ask for a perfect person. Turn the face away, crop it, show hands doing one simple thing, let the
person be small, out of focus or in motion. If the face matters, use a photo of a real person who agreed to it.

**Say it to the model:** `Natural skin with visible pores and slight redness on the knuckles. Both hands grip the cup and
the fingers press against it. Face turned away from the camera, partly out of frame.`

## A little imperfection
**What it is.** A small trace that something really happened: someone was here, the wind blew, the camera moved. Real
photographs are full of accidents. Generated ones are not, so a scene in which everything is clean, centred and evenly lit
reads as fake even when no detail is wrong.

**It is not** dirt, damage, a bad photo or a random mistake. It must have a cause that you can name. "A drop of milk ran down the
cup because it was just poured" is imperfection. "Some stains" is mess.

**Choose one or two per picture:**

- **Traces of use:** a creased apron, coffee ring under the cup, worn edge of the counter, a crumb next to the croissant.
- **Traces of time:** half-melted ice, steam, a fold in the paper, a petal that fell off.
- **The body:** a strand of hair across the face, a rolled-up sleeve that is uneven, laces of different lengths.
- **The camera:** slight blur of the moving hand, film grain, the horizon tilted by one degree, something cut by the edge
  of the frame, a bit of sun flare.
- **The moment:** a look away from the camera, a half step, laughing with eyes closed.

**What stays perfect:** the product. Its shape, label, colour and logo must match reality exactly. Put the imperfection next to
the product, never on it, unless the wear is the point.

**Say it to the model:** `The sleeve is pushed up unevenly, one drop of milk runs down the outside of the glass, the barista's
moving hand is slightly blurred. Shot by hand on 35 mm film with fine grain.`

**Words that ruin it:** perfect, flawless, ultra-realistic, hyper-detailed, 8K, masterpiece, stunning, cinematic lighting.
They push the model to the shiny average. Describe a place, a light and an accident instead.
