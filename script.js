const navbar = document.getElementById('navbar');
const menu = document.querySelector('.nav-links');
const hamburger = document.querySelector('.hamburger');
const links = [...document.querySelectorAll('.nav-links a')];
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  const current = [...document.querySelectorAll('main section')].find(section => {
    const box = section.getBoundingClientRect();
    return box.top <= 150 && box.bottom >= 150;
  });
  if (current) links.forEach(link => link.classList.toggle('active', link.hash === `#${current.id}`));
});
hamburger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
});
links.forEach(link => link.addEventListener('click', () => menu.classList.remove('open')));
const titles = ['AI Developer', 'Python Engineer', 'Backend Specialist', 'Problem Solver'];
const typed = document.querySelector('.typed');
let titleIndex = 0;
let characterIndex = 0;
let deleting = false;
function typeTitle() {
  const title = titles[titleIndex];
  typed.textContent = title.slice(0, deleting ? characterIndex - 1 : characterIndex + 1);
  characterIndex += deleting ? -1 : 1;
  if (!deleting && characterIndex === title.length) { deleting = true; setTimeout(typeTitle, 1500); return; }
  if (deleting && characterIndex === 0) { deleting = false; titleIndex = (titleIndex + 1) % titles.length; }
  setTimeout(typeTitle, deleting ? 55 : 95);
}
setTimeout(typeTitle, 700);
document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('form-status').textContent = 'Thanks! Your message is ready to be connected to an email service.';
  event.target.reset();
});
const projects = {
  inspection: {
    title: 'AI-Powered Product Inspection Using YOLO',
    overview: 'A computer vision-based industrial product inspection system that analyzes uploaded product images, detects defects, reports confidence scores, classifies results as Good or Bad, and stores inspection history.',
    problem: 'Industrial inspection teams need a consistent way to review uploaded product images, understand defect locations, and monitor inspection history.',
    solution: 'The application connects a React dashboard with a FastAPI backend and YOLO detection workflow, then stores images and inspection history in Supabase for reporting and analytics.',
    technologies: 'Python | YOLO | FastAPI | React | Supabase',
    features: ['AI-based defect detection', 'Product image inspection', 'Defect location detection', 'Confidence score', 'Good/Bad quality classification', 'Inspection history', 'Dashboard analytics', 'Defect visualization', 'PDF report generation', 'Supabase image and history storage', 'Email/SMS notification support'],
    workflow: 'Upload Product Image → Image Validation → YOLO Detection → Defect Analysis → Quality Result → Save Inspection → Dashboard/Report',
    contribution: 'Full Stack & Dashboard Lead. Developed the React dashboard, integrated the FastAPI backend, implemented Supabase storage and inspection history, created dashboard statistics and defect-rate charts, implemented report generation, added product configuration, and worked on application integration and deployment.',
    categories: 'Bottle, Cable, Capsule, Carpet, Grid, Hazelnut, Leather, Metal Nut, Pill, Screw, Tile, Toothbrush, Transistor, Wood, and Zipper.'
  },
  resume: {
    title: 'AI Resume Analyzer',
    overview: 'An AI-powered resume analysis application that extracts text from PDF resumes and processes the extracted information using NLP techniques through an interactive Streamlit interface.',
    problem: 'Resume information is difficult to review consistently when important text and skills are spread throughout PDF documents.',
    solution: 'The application accepts a PDF resume, extracts its text with pdfplumber, processes the content with NLP techniques, and displays the resulting resume information and skills analysis in Streamlit.',
    technologies: 'Python | NLP | Streamlit | pdfplumber',
    features: ['PDF resume upload', 'Resume text extraction', 'NLP-based text processing', 'Skill identification', 'Resume information analysis', 'Resume content analysis', 'Interactive Streamlit interface'],
    workflow: 'Upload Resume PDF → PDF Text Extraction → NLP Processing → Resume Analysis → Display Results',
    contribution: 'Built the resume analysis workflow and interactive application experience described above.',
    categories: ''
  },
  silambattam: {
    title: 'AI-Enhanced Silambattam Game',
    overview: 'A traditional Tamil martial-arts-inspired combat game combining cultural elements with modern game mechanics.',
    problem: 'Create an engaging interactive game experience that presents Silambattam-inspired combat and progression through a digital format.',
    solution: 'The project combines JavaScript programming, game logic, and interactive UI development to support player movement, combat, level progression, rewards, upgrades, and themed environments.',
    technologies: 'JavaScript | HTML | CSS | Game Development | AI/Game Logic',
    features: ['Silambattam-inspired combat mechanics', 'Interactive player movement', 'Combat mechanics', 'Multiple game levels', 'Progressive difficulty', 'Player rewards and progression', 'Character and weapon upgrades', 'Multiple environments', 'Enemy/game logic', 'Interactive gameplay', 'Traditional Tamil cultural theme'],
    workflow: 'Player Entry → Character Selection → Combat → Enemy Challenges → Level Completion → Rewards → Upgrades → Next Level',
    contribution: 'This project demonstrates the ability to combine JavaScript programming, game logic, interactive UI development, and traditional cultural concepts into an engaging digital game experience.',
    categories: ''
  }
};
const dialog = document.getElementById('case-study-dialog');
const content = document.getElementById('case-study-content');
function openCaseStudy(key) {
  const project = projects[key];
  content.innerHTML = `<div class="case-study-content"><h2>${project.title}</h2><h3>Project Overview</h3><p>${project.overview}</p><h3>Problem</h3><p>${project.problem}</p><h3>Solution</h3><p>${project.solution}</p><h3>Technologies</h3><p>${project.technologies}</p><h3>Features</h3><ul>${project.features.map(feature => `<li>${feature}</li>`).join('')}</ul><h3>Workflow</h3><p>${project.workflow}</p>${project.categories ? `<h3>Supported Product Categories</h3><p>${project.categories}</p>` : ''}<h3>My Contribution</h3><p>${project.contribution}</p><h3>Screenshots</h3><div class="modal-visual">Project screenshots are not available yet.</div><h3>Project Links</h3><div class="modal-links"><span>GitHub link not provided</span><span>Live Demo link not provided</span></div></div>`;
  dialog.showModal();
}
document.querySelectorAll('.case-study').forEach(button => {
  button.insertAdjacentHTML('beforebegin', '<button class="project-link unavailable" type="button" disabled>View Project unavailable</button>');
  button.addEventListener('click', () => openCaseStudy(button.dataset.project));
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
