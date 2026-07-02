# SN Sagar - Personal Portfolio Website

A premium, modern, and responsive personal portfolio website built with HTML, CSS, and JavaScript. Designed for recruiters, ATS compatibility, and professional presentation.

![Portfolio Preview](assets/images/profile-placeholder.svg)

## Project Overview

This portfolio showcases SN Sagar's skills, experience, projects, education, and certifications as a Python Developer, Full Stack Developer, and aspiring Software Engineer. The design features glassmorphism UI, smooth animations, dark/light mode, and interactive sections optimized for performance and SEO.

## Features

- **Modern Design** — Glassmorphism cards, soft gradients, and elegant typography
- **Dark / Light Mode** — Persistent theme toggle with localStorage
- **Responsive Layout** — Mobile-first design using Bootstrap 5
- **Animations** — AOS scroll animations, typing effect, skill progress bars, counters
- **Interactive Hero** — Particle.js animated background
- **Sticky Navigation** — Active section highlighting on scroll
- **Scroll Progress Bar** — Visual reading progress indicator
- **Back To Top Button** — Smooth scroll to top
- **Contact Form** — EmailJS integration (no backend required)
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Loading Screen** — Smooth page reveal transition
- **Accessibility** — ARIA labels, reduced motion support, semantic HTML

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5, Custom CSS Variables |
| Scripting | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts (Poppins, Inter) |
| Icons | Bootstrap Icons |
| Animations | AOS (Animate On Scroll) |
| Background | Particles.js |
| Contact | EmailJS |
| Deployment | GitHub Pages, Netlify, Vercel |

## Folder Structure

```
portfolio/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # Custom styles & themes
├── js/
│   └── script.js           # All JavaScript functionality
├── assets/
│   ├── images/             # Profile & project images
│   ├── resume/             # Resume PDF file
│   └── icons/              # Favicon & icons
└── README.md
```

## Installation

1. **Clone or download** the repository:
   ```bash
   git clone https://github.com/SNSagar1217/portfolio.git
   cd portfolio
   ```

2. **Replace placeholder assets:**
   - Add your photo: `assets/images/profile.jpg` (update path in `index.html`)
   - Add your resume: `assets/resume/SN_Sagar_Resume.pdf`

3. **Configure EmailJS** (optional — for contact form):
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Create a service, template, and get your Public Key
   - Update credentials in `js/script.js`:
     ```javascript
     emailjs: {
       publicKey: 'YOUR_PUBLIC_KEY',
       serviceId: 'YOUR_SERVICE_ID',
       templateId: 'YOUR_TEMPLATE_ID'
     }
     ```

4. **Run locally:**
   - Open `index.html` directly in a browser, or
   - Use a local server:
     ```bash
     # Python
     python -m http.server 8000

     # Node.js (npx)
     npx serve .
     ```
   - Visit `http://localhost:8000`

## Deployment

### GitHub Pages

1. Push the project to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Save — your site will be live at `https://username.github.io/repo-name/`

### Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop the `portfolio` folder, or connect your GitHub repo
3. Build settings: no build command needed (static site)
4. Publish directory: `/` (root)
5. Deploy — Netlify provides a free `.netlify.app` URL

### Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Framework preset: **Other** (static HTML)
4. Root directory: `portfolio` (if nested) or `/`
5. Deploy — Vercel provides a free `.vercel.app` URL

## Customization

| What to Change | Where |
|----------------|-------|
| Personal info & content | `index.html` |
| Colors & styling | `css/style.css` (`:root` variables) |
| Animations & EmailJS | `js/script.js` |
| Profile photo | `assets/images/` |
| Resume PDF | `assets/resume/` |
| Favicon | `assets/icons/favicon.svg` |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and portfolio use.

---

**SN Sagar** — Python & Full Stack Developer  
📧 snsagar85@gmail.com | 📍 Bengaluru, Karnataka, India
