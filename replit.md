# Vandana Sharma Portfolio

## Overview

This is a personal portfolio website for Vandana Sharma, a Front-End Developer and Computer Science Engineering student. The portfolio is a single-page application (SPA) built with vanilla HTML, CSS, and JavaScript, showcasing professional experience, skills, projects, education, certifications, and contact information. The site features a modern, gradient-based design with smooth scrolling, responsive navigation, and intersection observer animations.

**Created:** November 17, 2025  
**Status:** Production-ready

## Recent Changes

**November 17, 2025**
- Initial portfolio creation from resume PDF
- Implemented all sections: Hero, About, Skills, Projects, Education, Certifications, Contact
- Added modern linear gradient color scheme (purple, blue, pink tones)
- Implemented smooth scroll animations using Intersection Observer API
- Created responsive design with mobile-first approach
- Added interactive elements: skill bar animations, hover effects, smooth navigation
- Configured workflow to serve on port 5000 using Python HTTP server
- Updated all social media and project links with accurate URLs from resume

## User Preferences

**Communication Style:** Simple, everyday language

## Project Architecture

### Frontend Architecture

**Technology Stack:** Pure vanilla JavaScript with no frameworks or build tools
- **Rationale:** Demonstrates fundamental web development skills without framework overhead, ensuring fast load times and minimal dependencies
- **Benefits:** No build process required, easy deployment, lightweight, and highly performant
- **Trade-offs:** Manual DOM manipulation and state management; less structured than framework-based approaches

**Single Page Application (SPA) Design**
- All content sections are contained within a single HTML file (`index.html`)
- Navigation uses anchor links (`#home`, `#about`, `#skills`, etc.) for smooth scrolling between sections
- **Rationale:** Provides seamless user experience without page reloads while maintaining simplicity
- **Benefits:** Fast navigation, better UX, easier to maintain for portfolio use case

### CSS Architecture

**CSS Custom Properties (CSS Variables) for Theming**
- Gradient-based color system with multiple predefined gradients:
  - Primary gradient: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
  - Secondary gradient: `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`
  - Accent gradient: `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`
- Dark theme with rich gradients as primary visual language
- CSS variables for maintainable color management
- **Rationale:** Enables easy theme customization and maintains visual consistency
- **Design System:** Organized around dark mode aesthetics with purple/blue gradient accents

**Responsive Design Strategy**
- Mobile-first approach with hamburger menu for smaller screens
- **Components:** Navbar with hamburger toggle, responsive grid layouts for projects/skills
- Breakpoints: 968px (tablets), 600px (mobile phones)
- **Rationale:** Ensures accessibility across all device sizes, critical for portfolio visibility

### JavaScript Interactions

**Navigation System**
- Hamburger menu toggle for mobile navigation
- Scroll-based navbar state changes (adds 'scrolled' class after 100px scroll)
- Automatic menu closing when navigation links are clicked
- Smooth scroll behavior for anchor links with offset for fixed navbar
- **Rationale:** Provides smooth mobile UX while maintaining clean desktop navigation

**Animation System**
- Intersection Observer API for scroll-triggered animations
- Progressive element reveal as sections enter viewport
- Specialized skill bar animations for the skills section
- Parallax effect on hero section for subtle depth
- **Rationale:** Modern, performant approach to scroll animations without heavy libraries
- **Observer Configuration:** 10% threshold with -50px bottom margin for optimal trigger timing
- **Observed Elements:** 
  - Sections for fade-in effects
  - Skill categories with specialized bar animations
  - Project cards for portfolio showcase
  - Timeline items for education/experience display
  - Certification cards
  - Competency items for skills display
  - Contact items

### Styling Philosophy

**Color System**
- Dark theme with rich gradients as primary visual language
- CSS variables for maintainable color management:
  - Background layers: `--bg-dark`, `--bg-light`, `--bg-card`
  - Text hierarchy: `--text-primary`, `--text-secondary`
  - Gradient presets for various UI elements
- **Rationale:** Creates modern, professional appearance while enabling easy theme modifications

**Typography**
- Google Fonts integration: Poppins (weights 300-700)
- **Rationale:** Clean, modern sans-serif that's highly readable and professional

**Transition System**
- Global transition variable: `cubic-bezier(0.4, 0, 0.2, 1)` with 0.3s duration
- **Rationale:** Consistent, smooth animations throughout the site using Material Design easing

## External Dependencies

### CDN Resources

**Font Awesome 6.4.0**
- **Purpose:** Icon library for social media links, skill indicators, and UI embellishments
- **Integration:** Loaded via CloudFlare CDN
- **Usage:** Icons for contact methods, technology stack representation, project types

**Google Fonts**
- **Font Family:** Poppins (multiple weights: 300, 400, 500, 600, 700)
- **Purpose:** Primary typography for entire site
- **Integration:** Loaded with preconnect optimization for performance
- **Rationale:** Provides professional, modern typography with excellent readability

### Performance Optimizations

- DNS prefetching for Google Fonts (`preconnect` to fonts.googleapis.com and fonts.gstatic.com)
- **Rationale:** Reduces font loading latency by establishing early connections
- CSS and JS files are locally hosted for faster initial load
- Efficient Intersection Observer implementation for animations

### Browser APIs

**Intersection Observer API**
- **Purpose:** Efficient scroll-based animations and lazy content reveal
- **Browser Support:** Modern browsers (IE11 not supported)
- **Rationale:** More performant than scroll event listeners; aligns with modern web standards

## Portfolio Sections

### 1. Hero Section
- Animated gradient background with floating orbs
- Professional introduction and tagline
- Call-to-action buttons (View My Work, Get In Touch)
- Social media links (Email, LinkedIn, GitHub)
- Scroll indicator with mouse animation

### 2. About Section
- Professional summary
- Current education status and focus
- Core competencies grid with 8 key skills:
  - Front-End Development
  - Responsive Web Design
  - React Components
  - DOM Manipulation
  - State Management
  - API Integration
  - Version Control (Git/GitHub)
  - Debugging

### 3. Skills Section
- **Languages:** HTML5, CSS3, JavaScript (ES6), Python, SQL
  - Animated progress bars showing proficiency levels
- **Frameworks & Libraries:** React.js, Bootstrap, Tailwind CSS
- **Developer Tools:** Git, GitHub, VS Code, GitHub Pages
- **CS Fundamentals:** Data Structures, Algorithms, Sorting, Searching, Recursion

### 4. Projects Section
- **E-Commerce Website**
  - Fully functional platform with product listings
  - Modern UI/UX with hero offers
  - Mobile-first responsive layouts
  - Seasonal discounts and promotional banners
  - Technologies: HTML5, CSS3, JavaScript, Git
  
- **RakshaShield**
  - Modern UI with Tailwind CSS and dark mode
  - React Query for state management
  - Real-time emergency alerts with WebSocket
  - Technologies: React, TypeScript, Tailwind CSS, WebSocket

### 5. Education Section
- Timeline-style layout with animated dots
- **B.Tech in Computer Science Engineering** (2022-2026)
  - Hitech Institute of Engineering Technology, Ghaziabad
  - CGPA: 7.8
- **Class XII** (2022) - 77.5%
- **Class X** (2020) - 86.5%

### 6. Certifications Section
- **Git & GitHub** - LetsUpgrade (September 17, 2025)
  - Certificate ID: LUEGGJUN1251340
- **Zero to Hero Python** - LetsUpgrade (September 18, 2025)
  - Certificate ID: LUEPYTJUN1252281

### 7. Contact Section
- Email: vandana.shar2207@gmail.com
- Phone: +91 7982553514
- Location: Ghaziabad, India
- Social media buttons (Email, LinkedIn, GitHub)

## Contact Information

- **Email:** vandana.shar2207@gmail.com
- **Phone:** +91 7982553514
- **Location:** Ghaziabad, India
- **LinkedIn:** https://linkedin.com/in/vandana-sharma-322789230
- **GitHub:** https://github.com/vandanashar

## Deployment

The portfolio is served using Python's built-in HTTP server on port 5000. The workflow is configured to automatically start the server when the Repl runs.

**Workflow Configuration:**
- Name: Portfolio Server
- Command: `python -m http.server 5000`
- Port: 5000
- Output: Webview

**To run manually:**
```bash
python -m http.server 5000
```

The site will be accessible at the Repl's webview URL.

## File Structure

```
.
├── index.html          # Main HTML file with all sections
├── styles.css          # Complete stylesheet with animations and responsive design
├── script.js           # JavaScript for animations and interactions
├── replit.md          # This documentation file
└── attached_assets/   # Original resume PDF
    └── Vandana_Sharma_SE (2)_1763368249940.pdf
```

## Future Enhancements

Potential improvements for future iterations:
- Add a contact form with email integration for direct messaging
- Implement a blog section to showcase technical articles and learnings
- Add a downloadable PDF version of the resume
- Create a dark/light theme toggle with smooth transitions
- Add more interactive animations like particle effects or typing animations in hero section
- Integrate a CMS for easier content updates
- Add project detail pages with more screenshots and live demos
