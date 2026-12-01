# Hajeeth Ahamed (Ahamed Riz) — Portfolio

Personal portfolio built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 3, featuring an interactive 3D avatar and a 3D skills keyboard (Three.js / react-three-fiber / `@chibi3d/runtime`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:1234
npm run build      # production build
npm run lint
npm run typecheck
```

## Where things live

| Path | What |
| --- | --- |
| `src/app/` | Routes: `/`, `/blogs`, `/resume`, `/api/send` (contact form), sitemap, robots |
| `src/components/sections/` | Page sections: hero, what I do, skills, projects, experience, events, certificates, contact |
| `src/data/` | Content: `config.ts`, `projects.tsx`, `services.ts`, `events.ts`, `certificates.ts`, `constants.ts` |
| `src/components/character/` | Hero 3D avatar (`public/models/avatar.glb`) |
| `src/components/keyboard/` | 3D skills keyboard and its scroll choreography |
| `src/components/game/`, `src/components/realtime/` | Multiplayer game and chat (need a socket server) |
| `public/` | Static assets, resume PDF, certificates, 3D models |

## Environment variables

All optional. Create `.env.local`:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends contact-form email through Resend. Without it the form cannot deliver mail. |
| `NEXT_PUBLIC_WS_URL` | Socket.io server for realtime chat/game. Without it those features stay hidden. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID. |
| `UMAMI_SITE_ID`, `UMAMI_DOMAIN` | Umami analytics; the script loads only when both are set. |
| `NEXT_PUBLIC_LEGACY_HOST` | Host that shows a "moved" notice. |

## Deployment

The app uses API routes and Cache Components, so it needs a Node host (for example Vercel). GitHub Pages cannot serve it. Set `site` in `src/data/config.ts` to the final URL.

## Notes

- The original static site (`index.html`, `style.css`, `script.js`, `img/`) is kept at the repo root for reference.
- Third-party 3D assets under `public/assets/game/` carry their own licenses (see the `License.txt` files).
