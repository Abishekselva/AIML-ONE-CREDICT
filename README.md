# Abishek S Portfolio

A responsive personal portfolio for Abishek S, an AI Developer specializing in Python, Java, FastAPI, AI/ML, Generative AI, computer vision, REST APIs, and backend development.

The portfolio is built with plain HTML, CSS, and JavaScript. It does not use React or a frontend framework.

## Current Changes

- Converted the portfolio from a React/Vite entry point to a standalone HTML page.
- Added a responsive dark AI-inspired visual design with Syne and Space Mono typography.
- Added hero, About, Skills, Featured Projects, Contact, and Footer sections.
- Updated the About section for AI development, backend engineering, and freelance services.
- Added responsive navigation with a mobile menu and active-section highlighting.
- Added a rotating hero role title using vanilla JavaScript.
- Added a front-end contact form confirmation. It does not send email until an email service or backend is connected.
- Replaced the old project cards with exactly three featured projects.
- Added project-specific visual placeholders because no screenshots currently exist in the project.
- Added View Case Study modals with project overview, problem, solution, technologies, features, workflow, contribution, screenshot placeholder, and link status.
- Kept GitHub and Live Demo links unavailable because real project URLs were not provided.

## Featured Projects

### 1. AI-Powered Product Inspection Using YOLO

A computer vision-based industrial inspection system for uploaded product images. It detects defects, identifies defect locations, reports confidence scores, classifies the result as Good or Bad, and stores inspection history.

**Technologies:** Python, YOLO, FastAPI, React, Supabase

**My role:** Full Stack & Dashboard Lead

**Contribution:**

- Developed the React dashboard
- Integrated the FastAPI backend
- Implemented Supabase storage and inspection history
- Created dashboard statistics and defect-rate charts
- Implemented report generation
- Added product configuration
- Worked on application integration and deployment

**Supported categories:** Bottle, Cable, Capsule, Carpet, Grid, Hazelnut, Leather, Metal Nut, Pill, Screw, Tile, Toothbrush, Transistor, Wood, and Zipper.

The project uses uploaded product images. It is not described as a real-time camera inspection system, and the role is not described as ML model lead.

### 2. AI Resume Analyzer

An application that extracts text from PDF resumes and processes the extracted content using NLP techniques in an interactive Streamlit interface.

**Technologies:** Python, NLP, Streamlit, pdfplumber

**Features:**

- PDF resume upload
- Resume text extraction
- NLP-based text processing
- Skill identification
- Resume information analysis
- Resume content analysis
- Interactive Streamlit interface

### 3. AI-Enhanced Silambattam Game

A traditional Tamil martial-arts-inspired combat game combining cultural elements with modern game mechanics, interactive movement, challenges, rewards, progression, and upgrades.

**Technologies:** JavaScript, HTML, CSS, Game Development, AI/Game Logic

**Features:**

- Silambattam-inspired combat mechanics
- Interactive player movement
- Multiple game levels and progressive difficulty
- Player rewards and progression
- Character and weapon upgrades
- Multiple environments
- Enemy/game logic
- Traditional Tamil cultural theme

The project demonstrates JavaScript programming, game logic, interactive UI development, and cultural storytelling. The AI component is presented as game logic rather than advanced AI.

## Project Structure

```text
AIML-ONE-CREDICT-main/
├── index.html       # Main static portfolio page and project content
├── styles.css       # Global layout, theme, responsive styles, and animations
├── project.css      # Featured project cards and case-study modal styles
├── script.js        # Navigation, typing title, contact form, and case-study modal logic
├── README.md        # Project documentation
└── src/             # Previous React source files retained in the workspace; not loaded by index.html
```

## Run Locally

This is a static website and can be opened directly:

1. Open `index.html` in a browser.
2. Or use a local static server from the project directory:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

The project currently has no active `package.json` build setup, so `npm run build` is not required for the static version.

## Customization

### Update contact details

Edit the contact links in `index.html`:

- Phone
- Email
- GitHub
- LinkedIn

### Add real project links

When the actual project URLs are available:

- Replace the unavailable GitHub and Live Demo text in `index.html` with real links.
- Update the Project Links area in `script.js` case-study content if needed.
- Do not add placeholder URLs that look like real repositories or deployments.

### Add screenshots

Place real screenshots in the project folder and replace the project visual placeholder markup in `index.html`. Update the case-study modal in `script.js` to show those files.

## Validation

The current static files have been checked with:

```bash
node --check script.js
```

The HTML, CSS, and JavaScript files also pass the available workspace diagnostics.

## Contact

- Email: abishek14122k2@gmail.com
- Phone: +91 93615 57488
- GitHub: <https://github.com/Abishekselva>
- LinkedIn: <https://www.linkedin.com/in/abishek-s-670731292/>
