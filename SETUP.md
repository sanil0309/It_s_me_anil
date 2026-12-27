# Setup, GitHub and Vercel

## 1. Install dependencies

Install Node.js 20.9 or newer from https://nodejs.org, then in the project folder:

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Open http://localhost:3000. Before publishing, check the production build:

```bash
npm run build
npm run start
```

## 3. Add your details

1. Open `src/data/site.ts` and fill in `github`, `linkedin` and `email`.
2. Open `src/data/content.ts` and add the stack and links for each project.
3. Replace `public/profile.png` with your photo. Keep the exact file name.
4. Replace `public/resume.pdf` with your resume. Keep the exact file name.

## 4. Create a GitHub repository

1. Go to https://github.com/new.
2. Name it `anil-3d-portfolio`.
3. Leave "Add a README", ".gitignore" and "license" unselected, because the project already has its own files.
4. Create the repository.

## 5. Push the source code

Run these in the project folder. Replace `YOUR_USERNAME`.

```bash
git init
git add .
git commit -m "Add 3D developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/anil-3d-portfolio.git
git push -u origin main
```

Don't upload `node_modules` or `.next`. The included `.gitignore` already leaves them out.

## 6. Import into Vercel and deploy

1. Go to https://vercel.com/new and sign in with GitHub.
2. Import `anil-3d-portfolio`. If it isn't listed, give Vercel access to the repository.
3. Keep the detected settings. The framework is Next.js, and no build changes are needed.
4. Optional: add `NEXT_PUBLIC_FORM_ENDPOINT` under Environment Variables to connect the contact form.
5. Deploy. Every later push to `main` deploys again.

## 7. Connect a custom domain later

1. In the Vercel project, open Settings, then Domains, and add your domain.
2. Create the DNS records Vercel shows you at the company where you bought the domain.
3. Add an environment variable `NEXT_PUBLIC_SITE_URL` with the full address, for example `https://example.com`.
4. Redeploy, so the sitemap and social previews use the new address.

## If something goes wrong

| Problem | Fix |
| --- | --- |
| `npm install` fails | Check that `node -v` shows 20.9 or newer |
| The old profile photo still shows | Delete the `.next` folder and restart |
| A setting in `.env.local` has no effect | Restart the server. On Vercel, redeploy |
| The 3D scene is a still picture | Turn on hardware acceleration in the browser, or check whether "reduce motion" is on |
