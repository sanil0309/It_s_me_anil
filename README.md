# Anil | 3D developer portfolio

The portfolio of Anil, a second-year B.Tech Computer Science and Engineering student. The first screen is a 3D workstation that types and runs small C, C++ and Java programs. Press keys on your own keyboard and the 3D one responds.

![Desktop view of the hero section](docs/screenshots/desktop-hero.png)

| Skills | Projects |
| --- | --- |
| ![Skills section](docs/screenshots/desktop-skills.png) | ![Projects section](docs/screenshots/desktop-projects.png) |

| Learning | Goals |
| --- | --- |
| ![Learning section](docs/screenshots/desktop-learning.png) | ![Goals section](docs/screenshots/desktop-goals.png) |

<img src="docs/screenshots/mobile-hero.png" alt="Phone view of the hero section" width="280">

- Repository: `https://github.com/YOUR_USERNAME/anil-3d-portfolio` (placeholder)
- Live site: not deployed yet

## Technology

| Area | Tools |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS |
| 3D | Three.js, React Three Fiber, Drei |
| Motion | Framer Motion |
| Icons | Lucide React, Simple Icons paths |
| Fonts | Oxanium, Hanken Grotesk, JetBrains Mono (self-hosted, OFL licensed) |

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run start` | Serves the production build |
| `npm run typecheck` | Checks TypeScript |
| `npm run lint` | Runs ESLint |

## Make it yours

| Change | Where |
| --- | --- |
| GitHub, LinkedIn and email | `src/data/site.ts`, under `links` |
| Project stacks, repository links, demos, screenshots | `src/data/content.ts`, under `projects` |
| Profile photo | Replace `public/profile.png`, keeping the name (4:5 portrait works best) |
| Resume | Replace `public/resume.pdf`, keeping the name |
| Programs on the 3D monitor | `src/data/programs.ts` |
| Colours and fonts | `src/styles/globals.css`, under `@theme` |

Anything still set to `null` shows a clearly marked placeholder on the site.

### Contact form

The form checks its fields in the browser. What happens next depends on your setup:

1. `NEXT_PUBLIC_FORM_ENDPOINT` is set: the message is sent there as JSON. Services such as Formspree give you a URL like this.
2. Only an email address is set in `site.ts`: the visitor's email app opens with the message filled in.
3. Neither is set: the form says the message was not sent and offers to copy it.

## Folder structure

```text
anil-3d-portfolio/
├── docs/screenshots/       README images
├── public/
│   ├── profile.png         Profile photo (placeholder avatar)
│   ├── resume.pdf          Starter resume
│   └── images/             Still image of the 3D scene, project screenshots
├── src/
│   ├── app/                Routes, metadata, sitemap, robots, icons
│   ├── sections/           One file per page section
│   ├── components/
│   │   ├── three/          The 3D workstation
│   │   ├── ui/             Shared small parts
│   │   └── icons/          Brand logos
│   ├── animations/         Framer Motion variants
│   ├── data/               All text and links
│   ├── hooks/              Tilt, media queries, active section
│   ├── lib/                Fonts, validation, monitor drawing
│   ├── fonts/              Font files and licences
│   └── styles/             Design tokens and effects
├── SETUP.md                GitHub and Vercel steps
└── vercel.json
```

There is no `public/models` folder because the 3D scene is built in code. Nothing has to be downloaded as a model file.

## Performance and accessibility

- The 3D code is a separate bundle, loaded after the page itself.
- Drawing stops when the hero is off screen.
- Phones and tablets get fewer particles and objects, and a lower pixel ratio.
- With "reduce motion" turned on, the scene is a still frame and the page animations are switched off.
- Browsers without WebGL see a still image of the same scene.

## Deploy

Follow [SETUP.md](SETUP.md).
