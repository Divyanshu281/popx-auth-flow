# PopX Authentication Flow

Mobile-first authentication screens for PopX, built with Vite, React 18, React Router DOM, and Tailwind CSS.

## Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates a production build.
- `npm run lint` runs ESLint.

## Source Layout

- `src/constants/content.js` contains app copy, route constants, alt text, and shared UI markers.
- `src/components/ui` contains reusable input and button components.
- `src/pages` contains the four PopX screens.
- `src/assets/images` contains the profile and camera assets used on the account screen.

## Notes

Styling is handled with Tailwind CSS only. Rubik is loaded from Google Fonts in `index.html` and exposed through the Tailwind theme as `font-rubik`.
