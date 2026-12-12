# The EN Foundation: The House

An interactive 3D website for The EN Foundation. Visitors explore a modern riad, the "House". It is lived in: delegates talk at the round table, students work in the studio, a speaker holds the salon, and doves circle overhead. Its courtyard and four rooms are the foundation's four pillars:

| Room | Pillar | What's inside |
|---|---|---|
| 00 The Courtyard | Who we are | Zellige courtyard, fountain with moving water, orange trees, lanterns and string lights, a couple strolling |
| 01 The Dialogue Hall | Diplomatic Dialogue | Round table: seated delegates, waving desk flags, nameplates, plus *your* empty gold seat |
| 02 The Youth Studio | Youth Empowerment | A presenter and students at workshop tables, "ENcourage · ENable · ENvision · ENgage" board |
| 03 The Salon | Women in Diplomacy | A speaker at the podium, an audience, a lounge, "Women shape diplomacy" banner |
| 04 The Gallery | Cultural Exchange | The foundation's posters (1777, Two Moroccos…) on the walls, visitors walking through |

## The journey (morning to dusk)

The scroll is also a day. Light, sky, shadows, bloom and lanterns change from chapter to chapter.

1. **Arrival** (morning): a loader with a counter, then an iris opens onto the House. The camera swoops in from far away, and the headline rises line by line.
2. **Who we are** (day): the camera drops toward the courtyard. Stats count up.
3. **Explore the House** (noon): hover a room for its tag, click to fly in, drag to look around. A card shows the pillar, events, a Register / Ask on WhatsApp button, a mini-map and previous/next.
4. **Programme**: an editorial agenda with filters and an accordion. A photo follows the cursor. Upcoming, past or "registration open" is worked out from today's date.
5. **At the table** (golden hour): partners. Hovering a partner lights up their seat; the speaker turns toward it.
6. **Team and voices**: a two-row marquee. The quote lights up word by word as you scroll.
7. **Take your seat** (dusk): the camera rests behind the empty gold chair. The visitor types their name and it appears on the nameplate. **Sit at the table** switches to a first-person view: the lanterns come on, the delegates turn to greet you, and a welcome appears with three next steps (WhatsApp community, apply to a department, book a call). Esc, scrolling or "Stand up" returns to the page.

There is an optional ambient soundscape (the fountain and a soft pad, off by default; the toggle is in the nav).

Without WebGL the page falls back to a still image, and the room cards still work. Reduced-motion settings are respected: no intro flight, no word animations, no camera drift.

## Editing content

All text, events, partners, team, departments and links live in **`src/data.js`**.
- Add an event with a `date` (YYYY-MM-DD) and an optional `register` link. Its status updates by itself.
- `room` decides which room shows it.

Photos are in `public/photos/`. They are cropped from Instagram screenshots, so **replace them with the original files** (same names) for sharper images.
The seal is `public/brand/seal-*.png`, made from the Linktree logo.

## Build

```bash
npm install
npm run build      # → dist/
npm run serve      # http://localhost:5174
```

`dist/` is a static site. Upload the folder to any host (Netlify, Vercel, cPanel, GitHub Pages).

## Performance

The renderer picks a quality tier and steps down by itself if frames are slow:

| Tier | Effects | Pixel ratio cap |
|---|---|---|
| high | ambient occlusion, bloom, tilt-shift, colour grade | 1.5 |
| medium | bloom, tilt-shift, colour grade | 1.25 |
| low | tilt-shift, colour grade | 1.6 |

Phones start at low. Rendering pauses while a solid section (programme, team, footer) covers the screen.

URL flags for testing:
- `?q=high|medium|low` locks a tier.
- `?still` behaves as if reduced motion were on.
- `?debug` exposes the stage as `window.__stage`.
- `?fast` lets the camera take large time steps. Use it for headless screenshots, where frames are slow.

## Code

- `src/scene/house.js`: the 3D model, built from code (walls with arches, furniture, table, fountain, lanterns, waving flags, swaying trees). No model files.
- `src/scene/people.js`: instanced architectural-model figures and what they do (talking, listening, walking).
- `src/scene/life.js`: doves and drifting gold dust.
- `src/scene/post.js`: post-processing (ambient occlusion, bloom, tilt-shift depth of field, colour grade with grain and vignette).
- `src/scene/stage.js`: renderer, lights, the time-of-day moods, camera rig, picking, quality tiers.
- `src/scene/textures.js`: canvas textures (zellige, floors, flags, nameplates, plaques).
- `src/sound.js`: the WebAudio soundscape.
- `src/main.js`: page content, loader, scroll-driven camera and moods, explorer, agenda, partners, nameplate, the seated finale, cursor.
- Stack: Three.js 0.169, Lenis, esbuild. Font: Archivo (variable width; condensed for headlines).
