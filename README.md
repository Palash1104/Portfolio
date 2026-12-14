# Portfolio — Midnight

Palash Tralshawala's portfolio: one long dark page with the dots globe turning
behind it. Built with Vite, React and Tailwind.

The previous bento version of the site is untouched, in its own `Portfolio`
folder next to this one.

## Running it

```bash
npm install     # once
npm run dev     # http://localhost:5173
npm run build   # production build into dist/
npm run preview # serve that build locally
```

## Where things are

| What | Where |
| --- | --- |
| Everything written on the page | `src/data/content.js` |
| Photos, logo, tech icons | `src/assets/` |
| Colours, fonts | `tailwind.config.js` |
| Hover effects, the waving hand | `src/index.css` |
| Section order | `src/App.jsx` |

To change the text, a project, a date or a link, edit `src/data/content.js` —
the components only arrange what they find there. To add a logo to the stack,
drop the image in `src/assets/tech/` and add an entry to `technologies` with
its `group` set to one of `techGroups`.

## The two canvases

`src/components/Stars.jsx` is the background dots globe: 10,000 points in a
sphere with the camera inside it (three.js, via react-three-fiber). It drifts a
few degrees toward the cursor.

`src/components/BlackHole.jsx` is the object in the hero, drawn on a plain 2D
canvas. A disk of 7,600 particles orbits a dark centre, and light from the far
half is bent up over the top. Move the pointer to tilt it; press and hold to
speed it up. It draws fewer particles on phones, stops while it is off screen
or the tab is hidden, and shows a single still frame for visitors who have
reduced motion turned on.

## Deploying

`npm run build` writes a static site to `dist/`, which any static host
(Vercel, Netlify, GitHub Pages, Cloudflare Pages) can serve as is.
