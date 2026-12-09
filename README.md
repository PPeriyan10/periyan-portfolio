# UNLOCK MY INTELLIGENCE – PERIYAN

Interactive Data Science, Artificial Intelligence, and Machine Learning personal portfolio for **Periyan** (MCA Computer Science student).

## Key Features

- **3D Digital Key & Door Intro (`DoorIntro`, `DigitalKey`, `DoorReveal`)**: CSS 3D perspective door animation unlocked by a floating golden key, with **Skip Intro**, **Replay Intro**, Escape-key support, and `prefers-reduced-motion` accessibility compliance.
- **Zero-Re-render Mouse Interactions**: Custom glowing cursor, `requestAnimationFrame` canvas particle trail, magnetic buttons, 3D skill & project card tilts, and layered parallax floating statistics cards (automatically disabled on touch devices).
- **Complete Portfolio Sections**: Hero, About Me, Education, Technical Skills (with honest proficiency tags), Project Showcase (with interactive details modal), Experience (HireMind AI), Certifications, and validated Contact form.
- **Graceful Fallbacks**: Clean UI fallbacks when `/assets/profile.jpg` or `/assets/resume.pdf` have not been uploaded yet.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure

```text
public/
  assets/
    profile.jpg        # Add your portrait photo here
    resume.pdf         # Add your resume PDF here
    projects/          # Optional project screenshots
    certificates/      # Optional certificate images
  favicon.svg
src/
  components/
    intro/             # DoorIntro, DigitalKey, DoorReveal
    effects/           # CustomCursor, CursorTrail, FloatingStats, ParticleBackground, MagneticEffect
    layout/            # Navbar, Footer, ScrollProgress
    sections/          # Hero, About, Education, Skills, Projects, Experience, Certifications, Contact
  data/                # Editable personal.js, skills.js, projects.js, experience.js
  hooks/               # useMousePosition.js, useReducedMotion.js
  App.jsx
  main.jsx
  index.css
```

## Setup & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview production build locally:
   ```bash
   npm run preview
   ```

## Customization Checklist

1. Add your portrait photo at `public/assets/profile.jpg` and resume PDF at `public/assets/resume.pdf`.
2. Update your email, GitHub, LinkedIn, and academic dates/CGPA in `src/data/personal.js`.
3. Add GitHub repository links, live demo links, and optional screenshots in `src/data/projects.js`.
4. Add internship dates/details and verified certificate images/links in `src/data/experience.js`.
5. Optionally connect the contact form in `src/components/sections/Contact.jsx` to Formspree, Web3Forms, or EmailJS.

## Deployment

Deploy the generated `dist/` folder after `npm run build` to **Vercel**, **Netlify**, or **Cloudflare Pages** (build command: `npm run build`, output directory: `dist`).
