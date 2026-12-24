/* ==========================================================================
   BIGJUU TECH — INTERACTIVE BEHAVIOUR & PROJECT SHOWCASE
   ========================================================================== */

const VERIFIED_PROJECTS = [
    {
        id: 'klozza-food-delivery',
        title: 'Klozza Food Delivery',
        category: 'E-Commerce • Food Delivery',
        filter: 'web',
        status: 'Client Platform • Live',
        image: 'https://images.pexels.com/photos/12725414/pexels-photo-12725414.jpeg',
        description: 'Comprehensive food delivery platform connecting customers with local restaurants for fast and reliable meal delivery.',
        fullDescription: 'Klozza is a modern food delivery service connecting customers with partner restaurants through structured food categories, real-time order tracking, and dedicated restaurant and rider portals.',
        features: [
            'Restaurant partnership management and onboarding',
            'Comprehensive food categorisation system',
            'Real-time order tracking and delivery workflow',
            'Multi-location coverage across Africa, Europe, and the Middle East',
            'Dedicated restaurant and rider login portals'
        ],
        technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
        link: 'https://klozza.com.ng/'
    },
    {
        id: 'thear-construction',
        title: 'The AR Construction',
        category: 'Web Development • Construction',
        filter: 'web',
        status: 'Client Website • Live',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop&crop=center',
        description: 'Corporate website for a building and construction management firm showcasing services, project galleries, and lead capture.',
        fullDescription: 'A comprehensive business website for The AR Construction firm, featuring modern responsive layouts, structured service showcases, project galleries, and contact integration to establish credibility and generate leads.',
        features: [
            'Responsive design optimised for mobile, tablet, and desktop',
            'Service portfolio with detailed project galleries',
            'Lead-generation contact forms',
            'SEO-optimised structure for local business visibility'
        ],
        technologies: ['React', 'JavaScript', 'HTML5', 'CSS3'],
        link: 'https://thearconstruction.com/'
    },
    {
        id: 'cleliza-spa',
        title: 'Cleliza Spa',
        category: 'Web Development • Wellness',
        filter: 'web',
        status: 'Client Website • Live',
        image: 'https://images.pexels.com/photos/6560298/pexels-photo-6560298.jpeg',
        description: 'Professional wellness and spa website offering holistic massage and therapeutic services in Accra, Ghana.',
        fullDescription: 'Cleliza Spa is a modern wellness website providing comprehensive spa service information — including massage therapy, facials, reflexology, and sauna sessions — paired with online appointment booking.',
        features: [
            'Online appointment booking system',
            'Detailed service portfolio and treatment descriptions',
            'Contact forms and Accra location information',
            'Responsive, SEO-optimised interface'
        ],
        technologies: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript'],
        link: 'https://clelizaspa.com/'
    },
    {
        id: 'guess-word-battle',
        title: 'Guess Word Battle',
        category: 'Interactive Web • Game',
        filter: 'web',
        status: 'Web Experiment • Live',
        image: 'https://images.pexels.com/photos/8762816/pexels-photo-8762816.jpeg',
        description: 'Fast-paced interactive word puzzle game where players test their vocabulary and deduction within limited attempts.',
        fullDescription: 'Guess Word Battle is a fast-paced, browser-based word puzzle game inspired by classic Wordle mechanics. It provides real-time feedback on letter accuracy, scoring, and responsive play across devices.',
        features: [
            'Interactive word-guessing mechanics with limited attempts',
            'Real-time visual feedback on correct and misplaced letters',
            'Progress tracking and scoring system',
            'Deployed for instant zero-install browser play'
        ],
        technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Vercel'],
        link: 'https://guess-word-battle.vercel.app/'
    },
    {
        id: 'brochure-design',
        title: 'BigJuu Tech Services Brochure',
        category: 'Brand & Digital • Brochure',
        filter: 'content',
        status: 'BigJuu Tech • Live',
        image: 'https://i.ibb.co/yBs9Byvx/Whats-App-Image-2026-04-01-at-12-50-29-PM.jpg',
        description: 'Digital and print-ready services brochure presenting BigJuu Tech offerings, pricing tiers, and technical capabilities.',
        fullDescription: 'A comprehensive marketing brochure designed to communicate BigJuu Tech services, transparent pricing plans, and technical capabilities across both digital flipbook and print-ready formats.',
        features: [
            'Structured service descriptions and pricing plans',
            'Consistent brand layout and typography',
            'Print-ready and interactive digital flipbook formats',
            'Clear conversion calls-to-action'
        ],
        technologies: ['Adobe Photoshop', 'CorelDRAW', 'HTML5', 'CSS3'],
        link: 'https://online.flippingbook.com/view/581733453/'
    },
    {
        id: 'business-brochure',
        title: 'Business Brochure Design',
        category: 'Graphic Design • Brand Identity',
        filter: 'content',
        status: 'Design Project • Live',
        image: 'https://i.ibb.co/WWvL4b3f/Screenshot-2026-04-01-210437.png',
        description: 'Complete business brochure featuring company profiles, custom logos, and product mockups for corporate marketing.',
        fullDescription: 'A full business brochure design project encompassing company profile layout, custom logo creation, product visualisations, and print-ready marketing collateral.',
        features: [
            'Company profile layout and editorial structure',
            'Custom logo design and visual identity system',
            'Product mockups and high-resolution print assets'
        ],
        technologies: ['Adobe Photoshop', 'CorelDRAW'],
        link: 'https://online.flippingbook.com/view/580949835/'
    }
];

let currentFilter = 'all';

// ==========================================================================
// SCROLL PROGRESS & HEADER STATE
// ==========================================================================
const header = document.getElementById('header');
const scrollProgress = document.getElementById('scroll-progress');

function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (scrollProgress && scrollHeight > 0) {
        scrollProgress.style.width = `${Math.min((scrollTop / scrollHeight) * 100, 100)}%`;
    }

    if (header) {
        header.classList.toggle('is-scrolled', scrollTop > 40);
    }

    updateActiveNav(scrollTop);
}

const navSections = document.querySelectorAll('main section[id]');
function updateActiveNav(scrollTop) {
    navSections.forEach((section) => {
        const top = section.offsetTop - 130;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollTop >= top && scrollTop < bottom);
        }
    });
}

window.addEventListener('scroll', handleScroll, { passive: true });

// ==========================================================================
// MOBILE NAVIGATION DRAWER
// ==========================================================================
const mobileNav = document.getElementById('mobile-nav');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

function setMobileNav(open) {
    if (!mobileNav || !navToggle) return;
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && navClose) {
        navClose.focus();
    } else if (!open && navToggle) {
        navToggle.focus();
    }
}

if (navToggle) {
    navToggle.addEventListener('click', () => setMobileNav(true));
}

if (navClose) {
    navClose.addEventListener('click', () => setMobileNav(false));
}

document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta').forEach((link) => {
    link.addEventListener('click', () => setMobileNav(false));
});

// ==========================================================================
// SCROLL REVEAL
// ==========================================================================
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
);

document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

// ==========================================================================
// PROJECTS / CASE STUDIES TRACK
// ==========================================================================
const projectsTrack = document.getElementById('projects-track');
const trackPrev = document.getElementById('track-prev');
const trackNext = document.getElementById('track-next');

function renderProjects() {
    if (!projectsTrack) return;

    const list =
        currentFilter === 'all'
            ? VERIFIED_PROJECTS
            : VERIFIED_PROJECTS.filter((p) => p.filter === currentFilter);

    projectsTrack.innerHTML = '';

    list.forEach((project) => {
        const card = document.createElement('article');
        card.className = 'case-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Inspect ${project.title} case study`);

        card.innerHTML = `
            <div class="case-card-header">
                <h3 class="case-card-title">${project.title}</h3>
                <span class="case-card-arrow" aria-hidden="true">↗</span>
            </div>
            <div class="case-card-preview">
                <img src="${project.image}" alt="${project.title} project preview" loading="lazy">
                <span class="case-card-status">${project.status}</span>
            </div>
            <p class="case-card-desc">${project.description}</p>
            <div class="case-card-footer">
                <span class="case-card-category">${project.category}</span>
                <span class="case-card-tech">${project.technologies.slice(0, 2).join(' · ')}</span>
            </div>
        `;

        card.addEventListener('click', () => openModal(project.id));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(project.id);
            }
        });

        projectsTrack.appendChild(card);
    });
}

document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        currentFilter = pill.getAttribute('data-filter') || 'all';
        renderProjects();
        if (projectsTrack) {
            projectsTrack.scrollTo({ left: 0, behavior: 'smooth' });
        }
    });
});

if (trackPrev && projectsTrack) {
    trackPrev.addEventListener('click', () => {
        projectsTrack.scrollBy({ left: -380, behavior: 'smooth' });
    });
}

if (trackNext && projectsTrack) {
    trackNext.addEventListener('click', () => {
        projectsTrack.scrollBy({ left: 380, behavior: 'smooth' });
    });
}

// ==========================================================================
// CASE STUDY MODAL
// ==========================================================================
const modal = document.getElementById('project-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');

function openModal(projectId) {
    const project = VERIFIED_PROJECTS.find((p) => p.id === projectId);
    if (!project || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="modal-body-inner">
            <span class="eyebrow" style="margin-bottom:0">${project.status} • ${project.category}</span>
            <h2 class="modal-title" id="modal-title">${project.title}</h2>
            <img src="${project.image}" alt="${project.title} preview" class="modal-image">
            <p>${project.fullDescription}</p>
            <div>
                <h3 class="eyebrow" style="margin-bottom:0.5rem">Key Deliverables</h3>
                <ul class="modal-features">
                    ${project.features.map((f) => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            <div>
                <h3 class="eyebrow" style="margin-bottom:0.5rem">Verified Stack</h3>
                <div class="service-tags" style="border-top:none; padding-top:0">
                    ${project.technologies.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
                </div>
            </div>
            <div class="modal-actions">
                <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn--solid">
                    <span>Visit Live Project</span>
                    <span aria-hidden="true">↗</span>
                </a>
                <a href="#contact" class="pill-btn pill-btn--outline" id="modal-inquire-btn">
                    <span>Build Something Similar</span>
                </a>
            </div>
        </div>
    `;

    const inquireBtn = document.getElementById('modal-inquire-btn');
    if (inquireBtn) {
        inquireBtn.addEventListener('click', () => closeModal());
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal && modal.classList.contains('active')) {
            closeModal();
        }
        if (mobileNav && mobileNav.classList.contains('is-open')) {
            setMobileNav(false);
        }
    }
});

// ==========================================================================
// TOAST NOTIFICATION
// ==========================================================================
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
let toastTimer;

function showToast(message, duration = 3500) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ==========================================================================
// CONTACT FORM (EMAILJS PRESERVED)
// ==========================================================================
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('contact-submit');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.querySelector('span').textContent = 'Sending...';
        }

        try {
            if (typeof emailjs === 'undefined') {
                throw new Error('EmailJS SDK not loaded');
            }
            emailjs.init('Yy-SwEWzgsmpzNz2s');
            const result = await emailjs.send('service_2hjvfws', 'template_gnaihwb', data);

            if (result.status === 200) {
                showToast('Message sent! We will get back to you shortly.');
                contactForm.reset();
            } else {
                showToast('Could not send message. Please email info@bigjuu.info.');
            }
        } catch (err) {
            console.error('Contact form error:', err);
            showToast('Could not send message. Please email info@bigjuu.info.');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.querySelector('span').textContent = 'Start a Project';
            }
        }
    });
}

// ==========================================================================
// HERO INTERACTIVE SOLUTION BUILDER
// ==========================================================================
const BUILD_SOLUTIONS = {
    web: {
        label: 'WEB PLATFORM',
        title: 'Custom Web Apps & Business Platforms',
        subtitle: 'Engineered for speed, SEO, and real-world conversion.',
        deliverables: [
            'Responsive full-stack architecture & clean UI',
            'Database, authentication & payment/API integrations',
            'Technical SEO, analytics & production deployment'
        ],
        stack: ['React', 'Next.js', 'Node.js', 'PHP / MySQL'],
        exampleTitle: 'Klozza Food Delivery',
        exampleLink: 'https://klozza.com.ng/',
        subject: 'Web Platform Project Inquiry'
    },
    mobile: {
        label: 'MOBILE APPLICATION',
        title: 'Cross-Platform iOS & Android Apps',
        subtitle: 'Smooth mobile experiences built for everyday customer use.',
        deliverables: [
            'Single codebase for iOS & Android with native feel',
            'Real-time data sync, notifications & offline support',
            'App store readiness & backend API integration'
        ],
        stack: ['React Native', 'Firebase', 'REST APIs', 'Node.js'],
        exampleTitle: 'See Mobile & Web Capabilities',
        exampleLink: 'services.html',
        subject: 'Mobile Application Project Inquiry'
    },
    ai: {
        label: 'AI & AUTOMATION',
        title: 'Intelligent Workflows & AI Integration',
        subtitle: 'Eliminate repetitive manual tasks and connect your tools.',
        deliverables: [
            'Automated lead capture, notifications & data pipelines',
            'Custom AI assistants & smart document/workflow routing',
            'Reliable API integrations across existing business tools'
        ],
        stack: ['Python', 'Node.js', 'AI APIs', 'Webhooks'],
        exampleTitle: 'Explore Automation Services',
        exampleLink: 'services.html',
        subject: 'AI & Business Automation Inquiry'
    },
    brand: {
        label: 'BRAND & UI/UX',
        title: 'Product Design & Brand Identity Systems',
        subtitle: 'Clear, credible visuals that turn visitors into clients.',
        deliverables: [
            'UI/UX interface design & interactive prototypes',
            'Company profiles, custom logos & product mockups',
            'Print-ready & interactive digital brochures'
        ],
        stack: ['UI/UX Systems', 'Photoshop', 'CorelDRAW', 'HTML/CSS'],
        exampleTitle: 'BigJuu Tech Services Brochure',
        exampleLink: 'https://online.flippingbook.com/view/581733453/',
        subject: 'Branding & UI/UX Design Inquiry'
    }
};

const BUILD_KEYS = ['web', 'mobile', 'ai', 'brand'];
const heroShowcase = document.getElementById('hero-showcase');
const builderChips = document.querySelectorAll('.builder-chip');
const heroStartBuild = document.getElementById('hero-start-build');
let currentBuildIndex = 0;
let buildCycleTimer = null;
let userInteractedWithStudio = false;

function renderBuildSolution(key) {
    const item = BUILD_SOLUTIONS[key];
    if (!heroShowcase || !item) return;

    const idx = BUILD_KEYS.indexOf(key);
    if (idx !== -1) currentBuildIndex = idx;

    builderChips.forEach((chip) => {
        const isActive = chip.getAttribute('data-build') === key;
        chip.classList.toggle('active', isActive);
        chip.setAttribute('aria-selected', String(isActive));
    });

    if (heroStartBuild) {
        heroStartBuild.href = `contact.html?project=${encodeURIComponent(item.subject)}`;
    }

    const isExternal = item.exampleLink.startsWith('http');

    heroShowcase.innerHTML = `
        <div class="showcase-bar">
            <div class="showcase-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="showcase-label">BUILD STUDIO / ${item.label}</span>
            <span class="showcase-live"><span class="live-pulse" aria-hidden="true"></span>Ready</span>
        </div>

        ${!userInteractedWithStudio ? '<div class="studio-progress-track" aria-hidden="true"><div class="studio-progress-fill"></div></div>' : ''}

        <div class="showcase-stage">
            <div>
                <h2 class="showcase-title" style="font-size:1.3rem;">${item.title}</h2>
                <p class="showcase-cat">${item.subtitle}</p>
            </div>

            <ul class="showcase-deliverables">
                ${item.deliverables.map((d, i) => `<li style="--i:${i}"><i class="fas fa-check" aria-hidden="true"></i><span>${d}</span></li>`).join('')}
            </ul>

            <div class="showcase-stack">
                ${item.stack.map((s) => `<span class="showcase-stack-pill">${s}</span>`).join('')}
            </div>

            <div class="showcase-info" style="padding-top:0.5rem; border-top:1px solid rgba(255,255,255,0.12);">
                <div>
                    <span style="font-size:0.7rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-muted-on-dark);">Reference</span>
                    <p style="font-size:0.875rem; font-weight:600;">${item.exampleTitle}</p>
                </div>
                <a href="${item.exampleLink}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''} class="pill-btn pill-btn--light pill-btn--sm">
                    <span>View</span>
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        </div>
    `;
}

function startBuildCycle() {
    if (userInteractedWithStudio || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearInterval(buildCycleTimer);
    buildCycleTimer = setInterval(() => {
        const nextKey = BUILD_KEYS[(currentBuildIndex + 1) % BUILD_KEYS.length];
        renderBuildSolution(nextKey);
    }, 5500);
}

builderChips.forEach((chip) => {
    chip.addEventListener('click', () => {
        userInteractedWithStudio = true;
        clearInterval(buildCycleTimer);
        if (heroShowcase) heroShowcase.classList.add('is-paused');
        renderBuildSolution(chip.getAttribute('data-build') || 'web');
    });
});

if (heroShowcase) {
    heroShowcase.addEventListener('mouseenter', () => clearInterval(buildCycleTimer));
    heroShowcase.addEventListener('mouseleave', () => {
        if (!userInteractedWithStudio) startBuildCycle();
    });
}

// Pre-fill contact subject from URL ?project=...
function prefillContactSubject() {
    const subjectInput = document.getElementById('subject');
    if (!subjectInput) return;
    const params = new URLSearchParams(window.location.search);
    const projectParam = params.get('project');
    if (projectParam) {
        subjectInput.value = projectParam;
    }
}

// ==========================================================================
// INITIALIZE
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    renderBuildSolution('web');
    startBuildCycle();
    prefillContactSubject();
    renderProjects();
    handleScroll();
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
});
