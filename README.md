# Sujit Daniel · personal site

Static site built with [Astro](https://astro.build). Free to host on Vercel.

## Edit the words
Everything you'd want to change (intro, research, projects, experience, skills) is in `src/data/site.ts`.

## Swap in real images
- Headshot: put `public/img/headshot.jpg` in place and replace the `SD` placeholder in `src/pages/index.astro`.
- MRI slider: replace `public/img/mri-slice.webp` (a grayscale slice) and `public/img/mri-mask.png` (white where the lesion is, transparent elsewhere, same size). The current images are synthetic.
- CV: `public/Sujit-Daniel-CV.pdf` (phone number removed).

## Run it
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # static files in dist/

## Deploy
Import the GitHub repo on vercel.com (framework preset: Astro). Every push redeploys.
