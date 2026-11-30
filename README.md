# newmanfdo.com

Personal portfolio of Newman Fernando — Solution Architect · Applied AI.

Built with React 19, Vite 7, Tailwind CSS v4 and framer-motion. Deployed on Vercel.

## Updating content

All copy (profile, experience, projects, skills, certifications) lives in `src/data/content.js`.
Edit that file and push — no component changes needed.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run lint
```

## Structure

```
src/
  data/content.js        # all site content
  components/            # one component per section + ui.jsx (shared helpers)
  assets/                # photo and logo mark
public/                  # favicon, apple-touch-icon, og-image (social preview)
```
