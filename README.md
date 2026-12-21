# Mohammad Hisham Mir — Portfolio (React)

Personal portfolio website rewritten in **React 19**, **Vite 6**, **React Router (`HashRouter`)**, and **Tailwind CSS v4**, configured for free hosting on **GitHub Pages**.

## Highlights

- **Dual Distinct Theme System**
  - **Light Mode:** Warm editorial paper (`#FAF9F6`) with **Crimson Red** (`#DC2626`) accents
  - **Dark Mode:** Deep graphite slate (`#0B1116`) with **Teal** (`#2DD4BF`) accents and subtle amber metrics (zero purple!)
- **Multi-Page Architecture** powered by `HashRouter` (zero 404s on GitHub Pages refreshes)
  - `/` — Overview & hero with quick stats, career map preview, AI tools highlight, featured projects, and education
  - `/experience` — Interactive **Job History Journey Map** with alternating route waypoints, expandable details, and accessible modal view
  - `/skills` — **AI Coding Tools Proficiency** (Claude Code, GitHub Copilot, Google Antigravity) + full Technical Arsenal with category filters
  - `/projects` — All 6 projects with category filtering and real GitHub/Live links
  - `/education` — M.Tech & B.E. degrees (zero-backlog record, SGPA, research paper) + all 5 internships & trainings (including Certificate ID)
  - `/contact` — Direct contact links, copy-email action, resume PDF download, and pre-filled `mailto:` message composer

## Project Structure

```text
src/
├── components/
│   ├── common/       # Badge, ScrollToTop, SectionHeading, ThemeToggle
│   ├── experience/   # JourneyMap, ExperienceModal
│   ├── layout/       # Navbar, Footer, Layout
│   ├── projects/     # ProjectCard
│   └── skills/       # AIToolsShowcase, SkillGroup
├── context/          # ThemeContext
├── data/             # portfolioData.js (single source of truth)
├── pages/            # HomePage, ExperiencePage, SkillsPage, ProjectsPage, EducationPage, ContactPage
├── App.jsx
├── index.css
└── main.jsx
```

## Local Development

```bash
npm install
npm run dev
```

## Free Deployment on GitHub Pages

### Option 1: Automatic via GitHub Actions (Recommended)
1. Go to your repository **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to the `react` branch (already configured in `.github/workflows/deploy.yml`).
4. GitHub builds and publishes `dist/` automatically to `https://hishamized.github.io/portfolio/`.

### Option 2: Manual deploy using `gh-pages`
```bash
npm run deploy
```
This builds `dist/` and pushes it to the `gh-pages` branch. Then select `gh-pages` in **Settings → Pages**.
