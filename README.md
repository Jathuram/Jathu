# Jathuram — Futuristic Dark Theme Portfolio

A modern, responsive, futuristic dark-theme personal portfolio website built with plain **HTML**, **CSS**, and **JavaScript** (no frameworks or build tools required).

## Files

- `index.html` — Structure and content for Home, About Me, Skills & Roadmap, Projects, and Contact sections.
- `styles.css` — Dark futuristic themes, glassmorphism, neon glow cards, animations, and responsive breakpoints.
- `script.js` — Theme switcher, animated particle canvas, typing effect, interactive terminal, 3D card tilt, scroll HUD, copy-email button, and contact form mailto handler.

## Features Included

- **4 Switchable Color Themes** (top navbar dots or via terminal `theme <name>`):
  - Cyber Cyan & Violet (default)
  - Neon Blue & Magenta
  - Matrix Emerald Green
  - Crimson / Obsidian
- **Animated Particle Constellation Canvas** reacting subtly to mouse movement and theme colors.
- **Interactive Developer Terminal** supporting `help`, `whoami`, `about`, `skills`, `projects`, `education`, `location`, `roadmap`, `contact`, `theme <cyan|magenta|matrix|crimson>`, and `clear`.
- **Glassmorphism & 3D Tilt Cards** with cursor spotlight glow.
- **Typing Animation** in the hero section.
- **Scroll Progress HUD** with top neon bar, floating readout, and active navigation highlighting.
- **Direct Email + Copy Email + Contact Form UI** connected to `jathuramuthayakumar@gmail.com`.

## Personal Details Included

- **Name:** Jathuram
- **Role:** Full-Stack Developer in Training & Web Developer
- **Education:** Completed the G.C.E. Ordinary Level (O/L) Examination
- **Location:** 73/1, New Boundary Road, Sinna Urani, Batticaloa, Sri Lanka
- **Email:** `jathuramuthayakumar@gmail.com` (fixed from `@2gmail.com`)
- **Projects:** Empty-state blueprint slots ready for future builds.

## How to Customize Later

- **Add Your Profile Photo:** Save your photo in this folder as `profile.jpg`, then open `index.html`, uncomment `<img src="profile.jpg" ...>`, and remove the `.profile-placeholder` div inside `.profile-frame`.
- **Update Your Bio:** Edit the text inside `.about-bio-card` in `index.html`.
- **Add Real Projects:** Replace the placeholder cards in `#projects` with your finished project names, descriptions, tech tags, and GitHub/live demo links.
- **Run Locally:** Open `index.html` directly in any browser, or use the VS Code Live Server extension.

> **Note:** The contact form uses `mailto:` to open a pre-filled draft in the visitor's email app (plain HTML/CSS/JS has no backend server).