const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            
            if (entry.target.classList.contains('skill-category')) {
                animateSkillBars(entry.target);
            }
        }
    });
}, observerOptions);

const sections = document.querySelectorAll('section');
const skillCategories = document.querySelectorAll('.skill-category');
const projectCards = document.querySelectorAll('.project-card');
const timelineItems = document.querySelectorAll('.timeline-item');
const certCards = document.querySelectorAll('.cert-card');
const competencyItems = document.querySelectorAll('.competency-item');

sections.forEach(section => {
    section.classList.add('hidden');
    observer.observe(section);
});

skillCategories.forEach((category, index) => {
    category.style.transitionDelay = `${index * 0.1}s`;
    category.classList.add('hidden');
    observer.observe(category);
});

projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.2}s`;
    card.classList.add('hidden');
    observer.observe(card);
});

timelineItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.2}s`;
    item.classList.add('hidden');
    observer.observe(item);
});

certCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.2}s`;
    card.classList.add('hidden');
    observer.observe(card);
});

competencyItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.05}s`;
    item.classList.add('hidden');
    observer.observe(item);
});

function animateSkillBars(skillCategory) {
    const skillFills = skillCategory.querySelectorAll('.skill-fill');
    skillFills.forEach((fill, index) => {
        setTimeout(() => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width + '%';
        }, index * 100);
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

const coords = { x: 0, y: 0 };
const circles = document.querySelectorAll('.social-icon');

circles.forEach(circle => {
    circle.addEventListener('mouseenter', (e) => {
        circle.style.transform = 'scale(1.1) translateY(-5px)';
    });
    
    circle.addEventListener('mouseleave', (e) => {
        circle.style.transform = 'scale(1) translateY(0)';
    });
});

window.addEventListener('load', () => {
    const heroSection = document.querySelector('.hero');
    heroSection.classList.remove('hidden');
    heroSection.classList.add('show');
});

const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.05)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

let ticking = false;
let lastKnownScrollPosition = 0;

function updateParallax(scrollPos) {
    const hero = document.querySelector('.hero');
    if (hero) {
        const parallaxElements = hero.querySelectorAll('.hero-content');
        parallaxElements.forEach(el => {
            const speed = 0.5;
            const yPos = -(scrollPos * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }
}

window.addEventListener('scroll', () => {
    lastKnownScrollPosition = window.scrollY;

    if (!ticking) {
        window.requestAnimationFrame(() => {
            if (lastKnownScrollPosition < window.innerHeight) {
                updateParallax(lastKnownScrollPosition);
            }
            ticking = false;
        });
        ticking = true;
    }
});

const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.1}s`;
    item.classList.add('hidden');
    observer.observe(item);
});

console.log('%c👋 Welcome to Vandana Sharma\'s Portfolio!', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%c✨ Built with HTML, CSS, and JavaScript', 'color: #764ba2; font-size: 14px;');
