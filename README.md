# 🚀 Personal Portfolio — React + Vite

A futuristic, AI-themed personal portfolio website built with React and Vite. Showcasing skills in AI/ML, Power BI, and full-stack development.

---

## 📁 Project Structure

```
portfolio/
├── index.html              # HTML entry point
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
└── src/
    ├── main.jsx            # React app entry
    ├── index.css           # Global reset styles
    ├── App.jsx             # Main component (all sections)
    └── App.css             # All styles
```

---

## ⚡ Quick Start

### 1. Install Node.js
Download from https://nodejs.org (v18 or higher recommended)

### 2. Install Dependencies
```bash
cd portfolio
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open http://localhost:5173 in your browser.

### 4. Build for Production
```bash
npm run build
```
Output goes to the `dist/` folder — ready to deploy!

### 5. Preview Production Build
```bash
npm run preview
```

---

## ✏️ How to Customize

### 🔤 Change Your Name
In `src/App.jsx`, find and replace `"Your Name"` everywhere:
```jsx
// In Navbar component logo
<span className="logo-name">YourName</span>

// In Hero section
<h1 className="hero-name">Hi, I'm <span className="gradient-text">Your Name</span></h1>

// In code window
name = <span class="c-str">"Your Name"</span>

// In Footer
<div className="footer-logo">..YourName..</div>
```

---

### 📧 Update Contact Links
In `src/App.jsx`, find the `Contact` component and update:
```jsx
// Email
<a href="mailto:youremail@gmail.com">
  <div className="contact-value">youremail@gmail.com</div>
</a>

// GitHub
<a href="https://github.com/yourusername">
  <div className="contact-value">github.com/yourusername</div>
</a>

// LinkedIn
<a href="https://linkedin.com/in/yourusername">
  <div className="contact-value">linkedin.com/in/yourusername</div>
</a>
```
Replace `youremail@gmail.com`, `yourusername` with your actual details.

---

### 🛠️ Update Skills
Find the `SKILLS` array near the top of `App.jsx`:
```jsx
const SKILLS = [
  { name: "Python", level: 90, icon: "🐍", category: "Language" },
  // Add more or change levels (0-100)
];
```
- `name`: Skill display name
- `level`: Proficiency 0–100 (shown as progress bar)
- `icon`: Any emoji
- `category`: Label shown below skill name

---

### 🗂️ Update Projects
Find the `PROJECTS` array in `App.jsx`:
```jsx
const PROJECTS = [
  {
    id: 1,
    title: "AI Sentiment Analyzer",
    description: "Your project description...",
    tags: ["Python", "ML", "NLP"],
    github: "https://github.com/yourusername/project",
    live: "https://your-live-demo.com",
    color: "#7c3aed",  // Accent color for card hover
  },
  // Add more projects...
];
```

**To add a project image:**  
Click on any project card's image area directly in the browser — it will open a file picker where you can upload your own screenshot!

---

### 🎨 Change Theme Colors
In `App.css`, edit the `:root` CSS variables:
```css
:root {
  --bg: #06030f;             /* Main background */
  --purple: #7c3aed;         /* Primary accent */
  --cyan: #06b6d4;           /* Secondary accent */
  --pink: #ec4899;           /* Tertiary accent */
  --green: #10b981;          /* Available badge */
  --text: #e2d9f3;           /* Main text */
  --text-muted: #9987c5;     /* Secondary text */
}
```

---

### 📝 Update About Section
Find the `About` component in `App.jsx`. Edit the `<p>` paragraphs:
```jsx
<p>
  I'm a passionate developer with a deep interest in...
  (Write your own bio here)
</p>
```
Also update the info items:
```jsx
<div className="info-item">
  <span className="info-label">📍 Location</span>
  <span>Your City, India</span>
</div>
```

### 📄 Add Resume Download
In the `About` component, update the resume link:
```jsx
<a href="/resume.pdf" className="btn-primary" download>
  Download Resume ↓
</a>
```
Place your `resume.pdf` in the `public/` folder.

---

### 🖼️ Add Profile Photo
Replace the emoji avatar in the `About` component. Add your image to `public/` and use:
```jsx
// Replace the avatar-inner div with:
<div className="avatar-inner">
  <img 
    src="/profile.jpg" 
    alt="Your Name" 
    style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} 
  />
</div>
```

---

### 🔤 Change Typing Titles
In the `Hero` component, find:
```jsx
const titles = ["AI & ML Enthusiast", "Data Analyst", "Python Developer", "Problem Solver"];
```
Edit any of these strings to match your role!

---

## 🌐 Deploying

### Vercel (Recommended — Free)
1. Push code to GitHub
2. Go to https://vercel.com and sign in
3. Click "New Project" → Import your GitHub repo
4. Click "Deploy" — done! ✅

### Netlify (Free)
1. Push code to GitHub
2. Go to https://netlify.com
3. "Add new site" → "Import an existing project"
4. Build command: `npm run build`, Publish dir: `dist`

### GitHub Pages
```bash
npm install --save-dev gh-pages
```
In `package.json`, add:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
Then run `npm run deploy`.

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| CSS Variables | Theming system |
| Google Fonts | Syne + Space Mono |
| IntersectionObserver | Scroll animations |
| Pure CSS Animations | Hero particles, glows |

---

## 🗒️ Sections Overview

| Section | Description |
|---------|-------------|
| **Hero** | Name, typing animation, code window, CTA buttons |
| **About** | Bio, avatar, badges, info items, resume download |
| **Skills** | Animated progress bars for 8 skills + tag cloud |
| **Projects** | Cards with image upload, GitHub & live links |
| **Contact** | Social links + contact form |
| **Footer** | Logo, credits, social links |

---

## 💡 Tips

- The **project image upload** works in-browser. For production, consider integrating a backend or using Cloudinary for persistent image storage.
- The **contact form** currently shows a success animation only. Connect it to EmailJS (https://emailjs.com) to actually send emails — it's free and takes 5 minutes!
- All animations use pure CSS — no extra libraries needed.
- The portfolio is fully **responsive** for mobile, tablet, and desktop.

---

*Built with React + Vite · Futuristic AI Theme · © 2025 Your Name*
