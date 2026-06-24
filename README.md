# rakshitha-portfolio

Personal portfolio website for **Rakshitha M** — Data Analyst.

Built with Next.js 14 (App Router), Tailwind CSS, and zero external dependencies. Designed to impress hiring managers within 5–10 seconds of viewing.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + custom CSS animations
- **Fonts:** Space Grotesk, Inter, JetBrains Mono (Google Fonts)
- **No environment variables required**

## Project Structure

```
rakshitha-portfolio/
├── app/
│   ├── components/
│   │   └── Navbar.js          # Sticky nav with mobile menu
│   ├── sections/
│   │   ├── Hero.js            # Landing + animated chart visual
│   │   ├── About.js           # Bio, highlights, certifications
│   │   ├── Projects.js        # 3 featured data projects
│   │   ├── Experience.js      # Internship + certifications
│   │   ├── Skills.js          # Skill bars + badge grid
│   │   └── Contact.js         # Contact links + footer
│   ├── globals.css            # Global styles, animations
│   ├── layout.js              # Root layout + metadata
│   └── page.js                # Main page
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Design System

| Token | Value |
|-------|-------|
| Primary bg | `#020818` (deep navy) |
| Surface | `#050f2e` |
| Accent | `#22d3ee` (electric cyan) |
| Secondary | `#818cf8` (soft indigo) |
| Display font | Space Grotesk |
| Body font | Inter |
| Mono font | JetBrains Mono |

## Sections

1. **Hero** — Animated tagline, live chart widget, skills ticker
2. **About** — Bio, strength cards, education progress bar
3. **Projects** — 3 data projects with outcomes, scale, and tools
4. **Experience** — QSpiders internship + 4 certifications
5. **Skills** — Animated progress bars by category + competency badges
6. **Contact** — Email, phone, LinkedIn + open-to-work status
