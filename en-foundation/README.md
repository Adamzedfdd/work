# The EN Foundation: The House

An interactive 3D website for The EN Foundation. Visitors explore a modern riad, the "House". Its courtyard and four rooms are the foundation's four pillars:

| Room | Pillar | What's inside |
|---|---|---|
| 00 The Courtyard | Who we are | Zellige courtyard, fountain, orange trees |
| 01 The Dialogue Hall | Diplomatic Dialogue | Round table: partner seats with flags and nameplates, plus *your* seat |
| 02 The Youth Studio | Youth Empowerment | Workshop tables, "ENcourage · ENable · ENvision · ENgage" board |
| 03 The Salon | Women in Diplomacy | Podium with flags, lounge, "Women shape diplomacy" banner |
| 04 The Gallery | Cultural Exchange | The foundation's posters (1777, Two Moroccos…) framed on the walls |

## The journey

1. **Arrival**: an aerial view of the House slowly turning.
2. **Who we are**: the camera drops into the courtyard.
3. **Explore the House**: hover a room for its tag, click to fly in, drag to look around. A card shows the pillar, events, a Register / Ask on WhatsApp button, a mini-map and previous/next.
4. **Programme**: event cards. Upcoming, past or "registration open" is worked out from today's date.
5. **At the table**: partners. Hovering a partner lights up their chair.
6. **Team and voices**.
7. **Take your seat**: the camera sits behind an empty chair. The visitor types their name and it appears on the nameplate. Then: join the WhatsApp community, apply to one of six departments, or book a call.

Without WebGL the page falls back to a still image, and the room cards still work. Reduced-motion settings are respected.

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

## Code

- `src/scene/house.js`: the 3D model, built from code (walls with arches, furniture, table). No model files.
- `src/scene/textures.js`: canvas textures (zellige, floors, flags, nameplates).
- `src/scene/stage.js`: renderer, lights, camera rig, picking.
- `src/main.js`: page content, scroll-driven camera, explorer, partners, nameplate.
- Stack: Three.js 0.169, Lenis, esbuild. Font: Archivo (variable width; condensed for headlines).
