# Bangla Garden Restaurant

[Website](https://saiharshilk.github.io/bangla-garden-restaurant/) · [Source](https://github.com/saiharshilk/bangla-garden-restaurant)

A bilingual static restaurant guide for Parkchester. Hash routes cover Home, Menu, Our Kitchen, Visit and Help. React, TypeScript, Vite, Tailwind, GSAP ScrollTrigger, Three.js, Fiber and Drei run in the browser.

## Development

Use Node 24 and npm ci, then npm run dev. Run npm run build to check TypeScript and generate dist. Run npx vite preview --port 5198 and node test.mjs with Chrome installed for a browser smoke test. Pass a deployed base URL as the first argument to test production. Screenshots go to /tmp.

Push main or dispatch Pages in GitHub Actions with Pages set to GitHub Actions. The workflow builds and deploys dist. Change vite.config.ts and links here if renaming the repository.

## Editing

data.ts stores contact information, bilingual dish names, serving descriptions, ingredient notes and FAQs. Separate English and Bengali with a vertical bar. FAQ tuples reference zero-based category numbers. Update info.hours only after confirming both opening and closing times with staff. Restaurantji lists 8 AM and Bangladesh Circle lists 10 AM. Verify holiday hours, current menu, portions, prices, delivery area, dietary information and listing metrics before updating. The supplied Google Maps snapshot is static. No ordering or payment processing is included.

Add a dish and matching description, update List category mapping in main.tsx and assign its own model ID in Explorer and Scene.tsx. Page copy and route labels are in main.tsx. Language persists locally.

## Models and assets

Run blender -b -P handi.py from the project root to regenerate public/handi.glb. Scene.tsx adds procedural copper materials, lid, brass fittings, instanced rice, noise-deformed meat, herbs, spice meshes, plates, kitchen tools and GLSL steam. The scroll timeline moves separate object groups. The kitchen and dishes are illustrative. No external food imagery. Original code, geometry and logo are project assets. Fontsource packages bundle Fraunces, DM Sans and Noto Serif Bengali under OFL. Lucide icons use ISC. See dependency packages for licenses.

Use a current WebGL2-capable browser. Lower-end devices may render slowly. Reduced motion and narrow screens use manual opening. Maps require network access and may be blocked by privacy settings. Telephone and directions links remain available.
