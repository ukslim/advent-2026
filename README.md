# Advent Calendar 2026

A browser advent calendar. Twenty-four doors sit over a snowy village on Christmas night, and each one opens onto a hand-drawn Christmas picture with a short note. Some pictures are secular (Santa, snowmen, the pudding) and some are Christian (the star, the shepherds, the nativity).

## 100% vibe coded

Every line of this project was written by an AI: Claude, working in Claude Code. The human described what they wanted ("make me an advent calendar", "the holly leaves are not spiky", "add a gust of wind"), looked at the results and gave feedback. They did not write or edit any of the code or the artwork by hand.

All the artwork is SVG built from TypeScript. There are no image files, and no photos or clip art were used.

## Features

- Doors are locked until their date in December. Opened doors are remembered in your browser.
- The village is animated: falling snow, chimney smoke, twinkling stars and Santa's sleigh crossing the sky.
- Every so often a gust of wind swirls the snow and bends the chimney smoke.
- Each of the 24 pictures behind the doors is animated too.
- If your system asks for reduced motion, the animations are paused.
- Fonts (Cinzel Decorative, Cinzel and EB Garamond) are bundled with the site.
- The published site counts visits with [GoatCounter](https://www.goatcounter.com/), which uses no cookies. It also records events for doors opened, reopened or tried while locked, "Close all doors", and opening About. Nothing is counted in development, and no events are sent when `?day=N` is used.

## Running it

You need Node.js.

```sh
npm install
npm run dev      # development server at http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

To try doors before their date, add `?day=N` to the address. For example, `http://localhost:5173/?day=24` unlocks every door. "Close all doors", under the calendar, resets them.

## How it's built

Vite and TypeScript, with no framework.

| File | Contents |
| --- | --- |
| `src/main.ts` | Doors, dates, saved state and the popup |
| `src/front.ts` | The village scene on the front, including the wind |
| `src/scenes.ts` | The 24 pictures behind the doors |
| `src/art.ts` | Door frames, number plates and the picture wrapper |
| `src/content.ts` | The title and note for each day |
| `src/style.css` | Layout, door animation and typography |

## Licence

Public domain, under the [Unlicense](UNLICENSE).
