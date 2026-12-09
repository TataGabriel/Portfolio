# Signalfolio implementation plan

## Direction
- Design movement: editorial cyber-minimalism — a dark interface with warm orange signal energy, asymmetric framing, and restrained glass surfaces.
- Core principles: calm hierarchy, tactile interactions, intentional contrast, and motion that explains structure.
- Color philosophy: charcoal and dark grey create a quiet technical canvas; cream text keeps the page human; orange is reserved for action, focus, and the signal-core identity.
- Layout paradigm: wide editorial bands with offset content rails, a split hero, and horizontal project storytelling rather than centered template grids.
- Signature elements: orange signal-core 3D object, thin diagnostic grid/scanline textures, and small uppercase “system labels”.
- Interaction philosophy: every hover reveals depth or direction; controls feel like instruments, not decorations.
- Animation: low-amplitude float and pointer parallax in the hero; section reveals use opacity/translate only; reduced-motion disables transitions and the 3D canvas is simplified.
- Typography system: Space Grotesk for headlines and Inter for body/UI; oversized clamp-based display type, compact uppercase labels, relaxed body leading.
- Brand essence: a thoughtful engineer building expressive digital systems for people with ambitious ideas. Precise, curious, dependable.
- Brand voice: direct, warm, and craft-led. Example lines: “Build the thing people remember.” / “Good software should feel inevitable.”
- Wordmark & logo: compact “SG” monogram in a rounded square with an orange signal notch, paired with the editable name “YOUR NAME”.
- Signature brand color: #FF6B35 signal orange.

## Structure
- `src/App.tsx`: page composition, interaction state, contact and project modal behavior.
- `src/components/SignalCore.tsx`: client-only Three.js hero scene with pointer response and reduced-motion handling.
- `src/data/content.ts`: editable identity, project, service, skill, social and contact content.
- `src/index.css`: design tokens, responsive layout, component styling, motion and accessibility rules.
- `public/manus-routes.json`: route manifest for the single-page experience.
- `server/contact.mjs`: backend-ready contact handler contract and provider notes.

## Delivery
Use a single responsive page with semantic sections and anchor navigation. The contact form posts to `/api/contact`; until `CONTACT_ENDPOINT` is configured it returns a clearly labelled demo success response so the UI can be exercised without pretending to send mail.
