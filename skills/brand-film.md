[Nine ways](README.md) · [Luxury](../styles/LUXURY.md) · [Add motion](add-motion.md)

# Brand film

**There are two kinds of content. One sells: here it is, this is why. The other makes people want to live where the product lives.** Most small brands only make the first, because the second looks expensive. It mostly needs patience.

## You give
- **One photo of the product.**
- **Many pictures of the feeling.** Twenty at least, forty is better: stills from films, places, light, cloth, weather, rooms. The more they agree with each other, the calmer the result. One that doesn't fit spoils more than ten good ones help.
- **Two sentences:** what kind of world, what happens in it.

## Claude does

**1. Reads the pictures and keeps only what repeats.** Not "nice": *light* (low, from the left, late), *colours* (three, in HEX), *materials* (salt, linen, wet stone), *distance* (far or very near, nothing between), *speed* (slow, nobody hurries). What appears once is thrown out. This is the most useful half hour of the whole film.

**2. Decides:** world or selling. In a world film nobody explains anything and the product appears **in the last quarter, as if by accident**. Both at once is neither.

**3. Writes six to eight shots** of two to four seconds, together under thirty.

```text
1  3 s  far     A road above the sea, early. One car, small.              wind
2  2 s  near    A hand out of the window, fingers in the air.             wind, louder
3  4 s  far     A stone terrace. Somebody carries chairs outside.         chairs on stone
4  2 s  near    Salt on a wooden table, wiped away with a sleeve.         the sleeve
5  4 s  middle  Six people, talking. We hear them, not what they say.     voices, glass
6  3 s  near    The bottle among the plates, half empty.                  a laugh, outside the picture
7  4 s  far     The terrace at night, one lamp. The name.                 sea
```

Every shot says: how far, what is there, the one thing that moves, what is heard. The same person, coat and car all the way through, written down once and copied into every prompt.

**4. Makes the stills,** all with the same first paragraph about light, colours and film. Lays them in a row before anything moves. A film that works as a comic will work.

**5. Moves them,** each with one calm movement, and joins them:

```bash
node tools/make-motion.mjs 1.jpg --move pull --seconds 3 --size story --amount 4 --grain --out 1.mp4   # and so on
printf "file '%s'\n" 1.mp4 2.mp4 3.mp4 > list.txt && ffmpeg -f concat -safe 0 -i list.txt -c copy film.mp4
```

Sound makes half of it. Record wind, dishes and steps yourself with the phone, and lay one long sound under all the cuts.

**Or film it.** The plan is the same, a phone at six in the morning is a good camera, and then it needs no label.

## When it doesn't work
- **It looks like an advert for a bank:** too many smiles, too much sun. Take out every face that looks at us.
- **It falls apart:** two kinds of light. Choose one and throw the others away.
- **Nobody remembers what it was for:** the name comes too late or too small. Last shot, two seconds, nothing beside it.
