# Chandragiri Sandeep — Developer Portfolio

Personal developer portfolio for **Chandragiri Sandeep**, built with Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons, and Framer Motion.

## Overview

A dark, minimalist, responsive single-page portfolio presenting:

- **Hero & Availability**: Configurable internship availability status, resume download button, and direct profile links.
- **About Me**: Background at KL University (AI & Data Science, expected graduation 2029, CGPA 9.7/10).
- **Technical Skills**: Grouped skills across Programming Languages, Web Development, AI & Machine Learning, Deep Learning & Inference, Tools & Frameworks, and UI/UX.
- **Featured Projects**: Five project cards with custom architectural SVG visuals and configurable GitHub / Live Demo / screenshot fields.
- **Education & Activities**: Academic profile, Tech University Coding Club, and Full-Stack Development Bootcamp.
- **Contact & Footer**: Direct `mailto:` action, one-click email copy, LinkedIn & GitHub links, dynamic copyright year, and Back to Top navigation.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Framer Motion (`MotionConfig reducedMotion="user"`)

## Prerequisites

- **Node.js** 20+ (tested on Node 24)
- **npm** 10+

## Local Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Linting & Production Build

```bash
npm run lint
npm run build
npm run start
```

## How to Customize

### 1. Edit Profile Details & Skills

All profile text, availability badge toggle, skills, education, and activities live in [`data/portfolio.ts`](./data/portfolio.ts).

- To toggle the availability badge (`"Open to Internship Opportunities"`), set `portfolioData.profile.availability.enabled` to `true` or `false`.

### 2. Add Project Repository Links, Live Demos, and Screenshots

In [`data/portfolio.ts`](./data/portfolio.ts), update any project in `portfolioData.projects`:

- Set `githubUrl: "https://github.com/Sandeep-Chandragiri/<repo>"` to reveal the **GitHub** button.
- Set `liveUrl: "https://..."` to reveal the **Live Demo** button.
- Place screenshots inside `public/projects/` (for example `public/projects/visionport.png`) and set `image: "/projects/visionport.png"`. Leaving `image: null` renders the built-in vector visual.

### 3. Add or Replace Your Resume PDF

1. Place your real resume PDF at:
   ```text
   public/resume.pdf
   ```
2. Rebuild or restart the dev server (`npm run dev` / `npm run build`).
3. The **Download Resume** button will automatically link to `/resume.pdf` with the download filename `Chandragiri_Sandeep_Resume.pdf`.

## Deploying to Vercel

1. Create a new repository on GitHub and push this project:
   ```bash
   git add .
   git commit -m "Build developer portfolio"
   git branch -M main
   git remote add origin https://github.com/Sandeep-Chandragiri/<your-repo>.git
   git push -u origin main
   ```
2. Sign in to [Vercel](https://vercel.com) with your GitHub account.
3. Click **Add New... → Project** and import your GitHub repository.
4. Keep the detected **Next.js** framework preset and default build settings (`npm run build`).
5. Optionally set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your final production domain (used in metadata, `robots.txt`, and `sitemap.xml`).
6. Click **Deploy**.
7. Verify the live site: navigation links, mobile menu, project cards, contact `mailto:` link, and resume download.
8. Every future `git push` to your main branch automatically triggers a fresh Vercel deployment.
