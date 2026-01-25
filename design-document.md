# Design Document — Rahul Nayak Personal Homepage

## 1. Project Description

This is a **personal homepage** for Rahul Nayak, an MS Computer Science student at Northeastern University. The site is a static, front-end-only application built with vanilla HTML5, CSS3, and ES6+ JavaScript. It presents the author's skills, courses, projects (with links to GitHub repositories), and hobbies. A **football-style grid** of project images/links serves as the primary creative component. The site uses Bootstrap 5 for layout, ES6 modules for scripts, and is structured so that CSS, JS, and images live in separate folders. The goal is to provide a clear, professional, and accessible portfolio entry point.

## 2. User Personas

- **Recruiter / Hiring Manager (Primary)**
  - Goal: Quickly see technical skills, relevant courses, and project work.
  - Needs: Clear navigation, project links, contact/links (GitHub, LinkedIn).
  - Context: Scanning on desktop or laptop; may check on mobile.

- **Classmate / Peer (Secondary)**
  - Goal: Understand what you’re working on and find project repos.
  - Needs: Easy access to projects and a short “about” context.
  - Context: Usually on laptop or phone.

- **Instructor / Grader (Tertiary)**
  - Goal: Verify technical requirements (meta, structure, ES6 modules, creative component, multiple pages).
  - Needs: Obvious separation of CSS/JS/images, working links, and identifiable AI-generated page.
  - Context: Desktop; may validate HTML and run linters.

## 3. User Stories (Use Cases as Stories)

1. **As a recruiter,** I want to see your technical skills and courses at a glance so that I can judge fit for a role without opening many links.

2. **As a recruiter,** I want to open your projects in new tabs from a single place so that I can review your code and descriptions quickly.

3. **As a visitor,** I want to use a clear menu (Home, Projects, About) so that I can switch between skills/courses/hobbies and project details without getting lost.

4. **As a grader,** I want to find meta author/description, favicon, and organized folders (css/, js/, images/) so that I can confirm structure and accessibility requirements.

5. **As any user,** I want the site to work on my phone so that I can browse when away from my desk.

6. **As a visitor,** I want to see a distinctive football-style grid of project links on the homepage so that the site feels different from a generic list of links.

## 4. Design Mockups

### Homepage (index.html) — Wireframe Description

- **Top:** Fixed/navbar with “Rahul Nayak” and links: Home | Projects | About. Dark background, light text.
- **Hero:** Full-width band (gradient blue). Left: “Hi, I’m Rahul Nayak”, subtitle (Northeastern, Boston), short bio, two buttons: GitHub, LinkedIn.
- **Skills:** Section title “Technical Skills”. Grid of cards (Bootstrap row/col): Machine Learning & Cloud, Programming, Databases & API, Web & Tools. Each card has a short bullet/list of items.
- **Courses:** Section title “Courses”. Single column list: Programming Design Paradigm, Algorithms, Foundations of AI, Database Management Systems, Computer Systems, Mobile Application Development.
- **Projects:** Section title "Projects". Short intro line, then **football grid**: one circular ball divided into 4 black/white panels. Each panel: small image + project name; click opens GitHub in a new tab.
- **Premier League Table:** Section title "Premier League Table". A football league table showing courses and projects as teams competing for the top spot, with positions, matches played (P), wins (W), draws (D), losses (L), goal difference (GD), and points (Pts). Top 3 highlighted for Champions League, positions 4-5 for Europa League.
- **Hobbies:** Section title "Hobbies". Row of pills/badges: Football, Cricket, Basketball, Volleyball, Cooking, Music, Reading, Travel, Photography.
- **Footer:** One line: “© [year] Rahul Nayak. Boston, MA | nayak.ra@northeastern.edu”. Dark background.

### Projects Page (projects.html) — Wireframe Description

- Same header/footer as homepage; “Projects” is active in nav.
- One title: “Projects”.
- Grid of 4 cards (Bootstrap). Each card: image on top (with meaningful `alt`), title, short description, “View on GitHub” button. Cards are responsive (e.g. 1 col mobile, 2–4 col desktop).

### About Page (about.html) — Wireframe Description

- Same header/footer; “About” is active in nav.
- One title: “About”.
- Sections: **Background** (education, location), **Experience** (Origami, ResolveTech, GCP), **Beyond Code** (sports, cooking, music, reading, travel, photography). Short disclaimer that this page includes AI-generated narrative content.

### Football Component (Creative Element)

- **Concept:** A single circular "football" divided into 4 clickable panels (2 black pentagons, 2 white hexagons). Each panel shows a project image and title and links to the corresponding GitHub repo.
- **Placement:** Only on the homepage, in the "Projects" section.
- **Behavior:** Rendered by ES6 module `football.js`; each cell is an `<a>` containing an `<img>` (with descriptive `alt`) and a `<span>` for the title. CSS uses a circular container with a 2x2 grid inside, styled to look like a football; hover: slight brightness change.

These mockups are implemented in the current `index.html`, `projects.html`, `about.html`, and `css/main.css` / `js/football.js`.
