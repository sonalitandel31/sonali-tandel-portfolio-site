# Sonali Tandel – Portfolio Website

A modern, responsive personal portfolio website built with React, Vite, and Tailwind CSS. This portfolio showcases professional experience, skills, projects, education, and certifications with smooth scrolling animations and dark/light theme toggle.

This repository contains my personal portfolio website, built to showcase my skills, projects, and experience as a Software Engineer.  
The portfolio reflects my focus on clean UI, responsive design, and modern frontend development practices.

---

## 🚀 Live Demo
🔗 https://sonali-tandel-portfolio-site.vercel.app  
*(Deployed using Vercel)*

---

## 🛠️ Tech Stack
- **Frontend Framework:** React.js 18
- **Build Tool:** Vite (Fast build tool)
- **Styling:** Tailwind CSS + PostCSS
- **Custom Hooks:** useScrollAnimation for smooth scroll effects
- **Code Quality:** ESLint
- **Version Control:** Git, GitHub
- **Deployment:** Vercel

---

## ✨ Key Features
- ✅ **Fully Responsive Design** - Optimized for mobile, tablet, and desktop
- ✅ **Dark/Light Mode Toggle** - Theme switcher for user preference
- ✅ **Smooth Animations** - Custom scroll animation hooks for visual appeal
- ✅ **Clean Architecture** - Modular and reusable React components
- ✅ **Modern UI/UX** - Professional design with Tailwind CSS
- ✅ **Fast Performance** - Vite for instant HMR and optimized builds
- ✅ **Multiple Sections:**
  - Hero section with introduction
  - About section with background info
  - Experience timeline showcase
  - Educational background
  - Technical skills categorized
  - Project portfolio with project cards
  - Certifications & achievements
  - Contact form and information
  - Footer with social media links

---

## 📂 Project Structure
```
sonali-tandel-portfolio/
├── public/
│   └── assets/
│       ├── certificates/     # Certificate images
│       ├── projects/         # Project preview images
│       └── screenshorts/     # Screenshots
├── src/
│   ├── components/           # Reusable React components
│   │   ├── About.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/                 # Static content data
│   │   ├── certificates.js
│   │   ├── education.js
│   │   ├── experience.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/                # Custom React hooks
│   │   └── useScrollAnimation.js
│   ├── utils/                # Utility functions
│   │   └── helpers.js
│   ├── App.jsx              # Main App component
│   ├── App.css
│   ├── index.css
│   └── main.jsx             # Application entry point
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started (Local Setup)

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher) or yarn

### Installation & Setup

Follow these steps to run the project locally:

```bash
# Clone the repository
git clone https://github.com/sonali-tandel/sonali-tandel-portfolio.git

# Navigate to project directory
cd sonali-tandel-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will run on: **http://localhost:5173**

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint to check code quality
npm run lint
```

---

## 🎨 Components Overview

| Component | Purpose |
|-----------|---------|
| **Navbar** | Navigation header with logo and theme toggle |
| **Hero** | Introductory banner with headline and CTA |
| **About** | Personal background and professional bio |
| **Experience** | Professional work history and timeline |
| **Education** | Educational qualifications and institutions |
| **Skills** | Technical skills organized by category |
| **Projects** | Portfolio of completed projects with descriptions |
| **ProjectCard** | Reusable card component for project display |
| **Certificates** | Professional certifications and achievements |
| **Contact** | Contact form and communication information |
| **Footer** | Footer with social media links and copyright |
| **ThemeToggle** | Dark/light mode switcher component |

---

## 📝 How to Customize

### Update Profile Information
Edit the data files in `src/data/` directory to customize your portfolio:

#### Add/Edit Projects
`src/data/projects.js`:
```javascript
export const projects = [
  {
    id: 1,
    title: "Project Name",
    description: "Project description",
    image: "/assets/projects/image.png",
    technologies: ["React", "Tailwind CSS"],
    link: "https://project-url.com",
    github: "https://github.com/username/repo"
  }
];
```

#### Update Skills
`src/data/skills.js` - Add or modify technical skills by category

#### Add Experience
`src/data/experience.js` - Add work history, positions, and responsibilities

#### Add Education
`src/data/education.js` - Update educational background and institutions

#### Add Certifications
`src/data/certificates.js` - Showcase professional achievements

### Customize Styling
- **Tailwind CSS:** Edit `tailwind.config.js` for color schemes and design tokens
- **Custom CSS:** Modify `src/App.css` and `src/index.css` for additional styles
- **PostCSS:** Configure `postcss.config.js` for CSS processing

---

## 🌙 Dark Mode

The portfolio includes a built-in theme toggle that allows visitors to switch between light and dark modes. The preference is maintained during the session.

---

## 📱 Responsive Design

The portfolio is fully responsive and optimized for all device sizes:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)  
- 💻 Desktops (1024px and up)

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify or use Netlify CLI
```

### Deploy to GitHub Pages
Update the base URL in `vite.config.js` and deploy the `dist` folder

---

## 📸 Assets

Place your assets in the following directories:
- **Certificate Images:** `public/assets/certificates/`
- **Project Images:** `public/assets/projects/`
- **Screenshots:** `public/assets/screenshorts/`

---

## 👩‍💻 About Me

I am a Software Engineer with a strong foundation in frontend development and hands-on experience in building full-stack projects. I enjoy working with modern JavaScript frameworks, writing clean code, and continuously improving my technical skills.

### Interests
- 💻 Frontend & Full-Stack Development
- 🚀 Building real-world web applications
- 📚 Learning new technologies and best practices
- 🎨 Creating beautiful and responsive user interfaces

---

## 📬 Contact & Social Links

- **GitHub:** https://github.com/sonalitandel31/
- **LinkedIn:** https://www.linkedin.com/in/sonali-tandel
- **Portfolio:** https://sonali-tandel-portfolio-site.vercel.app

Feel free to reach out through the contact form on the portfolio or connect via the links above!

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues) if you want to contribute.

---

**Built with ❤️ by Sonali Tandel**
- **Email:** tandelsonali31@gmail.com
