# How the style pictures were made

Four files: `scene.js` builds the bottle, flower and runner in three.js, `bases.py` photographs them, `post.py` does the dithering, halftone, risograph and the other effects,
`over.py` sets the type. Useful if you want the same effect on your own photo: each one is a few lines in `post.py`.

```bash
npm i three @pmndrs/assets esbuild @fontsource-variable/archivo @fontsource-variable/inter @fontsource/instrument-serif @fontsource/vt323 @fontsource/unbounded @fontsource/syne @fontsource/black-han-sans
pip install playwright opencv-python numpy && playwright install chromium
mkdir -p base out fin
npx esbuild scene.js --bundle --format=iife --outfile=scene.bundle.js
python3 bases.py && python3 post.py && python3 over.py
```
