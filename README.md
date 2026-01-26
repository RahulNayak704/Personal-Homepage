# Rahul Nayak — Personal Homepage

**Author:** Rahul Nayak  
**Class Link:** Web Development  
**Email:** nayak.ra@northeastern.edu  
**Live Site:** https://rahulnayak704.github.io/Personal-Homepage/

## About

This is a front-end-only static personal homepage built with vanilla HTML5, CSS3, and ES6+ JavaScript. It showcases my skills, courses, projects, and hobbies. The site uses Bootstrap 5 for layout, ES6 modules for scripting, and includes football-themed original components: a **football-style project grid** (one circular ball with four black/white panels, each linking to a GitHub project), a **match-stats strip** in the hero (Projects · Courses · Skills), and a **Premier League Table** (courses and projects competing in a league format).

## Screenshot

![Homepage screenshot](images/screenshot.png)

## Structure

```
├── index.html          # Homepage
├── projects.html       # Cards with GitHub links
├── about.html          # About / AI-generated content page
├── css/
│   └── main.css        # Custom styles
├── js/
│   ├── main.js         # Entry module
│   └── football.js     # Football project grid component
├── images/
│   ├── favicon.svg     # Site icon
│   └── project-placeholder.svg
├── package.json
├── README.md
├── LICENSE             # MIT
└── design-document.md  # Design doc
```

## Instructions to Build / Run

1. **Clone or download** this repository.
2. **Install dependencies** (optional, for lint/format):
   ```bash
   npm install
   ```
3. **View the site** — open `index.html` in a browser, or use a local server:
   ```bash
   npx serve .
   ```
   Then open `http://localhost:3000` (or the URL shown).
4. **Lint:** `npm run lint`
5. **Format with Prettier:** `npm run format`

No build step is required; the site is static and runs without a backend.

## Pages

- **Home (`index.html`):** Hero, technical skills, courses, football project grid, hobbies.
- **Projects (`projects.html`):** Cards for Police Records, Fuel Consumption ML, NBA Prediction, Financial Data Analysis, with GitHub links.
- **About (`about.html`):** Background, experience, and hobbies; includes AI-generated narrative content.

## Tech Stack

- HTML5, CSS3, ES6+ (modules)
- Bootstrap 5.3 (grid + components)

## Use of Generative AI

- This project used ChatGPT (OpenAI) as a support tool during development.
Usage:
- Helped with HTML/CSS formatting and layout improvements.
- Assisted in refining content structure and readability.
- Used experimentally to explore a football-related feature idea.
Example Prompts:
- “Help format this HTML/CSS section for better layout.”
- “Suggest improvements for spacing and alignment.”
- “Brainstorm ideas for a football feature.”

## License

MIT — see [LICENSE](LICENSE).
