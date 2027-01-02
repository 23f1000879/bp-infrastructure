# B P Infrastructure

Website for B P Infrastructure, a reservoir and road contractor based in Nokha, Bikaner, Rajasthan.

**Live site:** https://www.bpinfrastructure.in

## What's on the site

- A scroll story on the homepage that builds a reservoir and road in live 3D
- Projects, services, about and contact pages
- An enquiry form that sends by email from the page, or opens WhatsApp with the details filled in

Phones get a lighter 3D scene. Weak phones and slow connections get still pictures instead.

## Run it locally

```sh
npm install
npm run dev
```

Then open http://localhost:8080.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local site |
| `npm run build` | Builds the production site into `dist` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code |

## Where things are

| Path | Contents |
|---|---|
| `src/config/site.ts` | Company and contact details |
| `src/data/` | Projects and services |
| `src/pages/` | Site pages |
| `src/three/` | The 3D reservoir scene |
| `vercel.json` | Hosting settings |

## Built with

React, TypeScript, Vite, Tailwind CSS and three.js. Hosted on Vercel.
