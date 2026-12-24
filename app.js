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
// CONTACT FORM & PROJECT INTAKE (EMAILJS PRESERVED)
// ==========================================================================
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('contact-submit');
const formStatus = document.getElementById('form-status');
const copyEmailBtn = document.getElementById('copy-email-btn');
const serviceIntakeChips = document.querySelectorAll('#service-intake-chips .intake-chip');
const tierIntakeChips = document.querySelectorAll('#tier-intake-chips .intake-chip');
let selectedTier = 'Not sure yet';

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText('info@bigjuu.info');
            showToast('Copied info@bigjuu.info to clipboard!');
        } catch {
            showToast('Email: info@bigjuu.info');
        }
    });
}

serviceIntakeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
        serviceIntakeChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const subjectInput = document.getElementById('subject');
        const subj = chip.getAttribute('data-subject');
        if (subjectInput && subj) {
            subjectInput.value = subj;
        }
    });
});

tierIntakeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
        tierIntakeChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        selectedTier = chip.getAttribute('data-tier') || 'Not sure yet';
    });
});

function setFormStatus(type, text) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status form-status--${type}`;
    formStatus.textContent = text;
}

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const subject = String(formData.get('subject') || '').trim();
        const rawMessage = String(formData.get('message') || '').trim();

        if (!name || !email || !subject || !rawMessage) {
            setFormStatus('error', 'Please complete all required fields before sending.');
            return;
        }

        const data = {
            name,
            email,
            subject,
            message: `${rawMessage}\n\n[Estimated Tier: ${selectedTier}]`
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
                setFormStatus('success', 'Inquiry sent! We will respond to your email shortly.');
                showToast('Message sent! We will get back to you shortly.');
                contactForm.reset();
            } else {
                setFormStatus('error', 'Could not send message right now. Please email info@bigjuu.info directly.');
                showToast('Could not send message. Please email info@bigjuu.info.');
            }
        } catch (err) {
            console.error('Contact form error:', err);
            setFormStatus('error', 'Could not send message right now. Please email info@bigjuu.info directly.');
            showToast('Could not send message. Please email info@bigjuu.info.');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.querySelector('span').textContent = 'Send Project Inquiry';
            }
        }
    });
}

// ==========================================================================
// HERO DYNAMIC SERVICE SLIDER WITH CUSTOM SVG ILLUSTRATIONS
// ==========================================================================
const HERO_SLIDES = [
    {
        tag: '01 / SOFTWARE & WEB PLATFORMS',
        headlineBefore: 'WE BUILD ',
        headlineHighlight: 'DIGITAL SYSTEMS',
        headlineAfter: ' THAT MOVE BUSINESSES FORWARD.',
        description:
            'High-performing websites, e-commerce platforms, and custom full-stack web applications engineered for speed, SEO, and real-world growth.',
        stack: ['React', 'Next.js', 'Node.js', 'PHP / MySQL'],
        subject: 'Web Platform Project Inquiry',
        svg: `
            <svg class="illus-svg" viewBox="0 0 420 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Web platform architecture illustration">
                <rect x="24" y="18" width="372" height="194" rx="14" fill="#1A1A1A" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
                <rect x="24" y="18" width="372" height="32" rx="14" fill="#222222"/>
                <circle cx="44" cy="34" r="4.5" fill="#79BC68"/>
                <circle cx="59" cy="34" r="4.5" fill="rgba(255,255,255,0.28)"/>
                <circle cx="74" cy="34" r="4.5" fill="rgba(255,255,255,0.28)"/>
                <rect x="130" y="27" width="160" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>
                <g class="illus-float">
                    <rect x="44" y="66" width="190" height="72" rx="10" fill="#111111" stroke="#79BC68" stroke-width="1.5"/>
                    <rect x="58" y="80" width="94" height="10" rx="5" fill="#79BC68"/>
                    <rect x="58" y="98" width="152" height="7" rx="3.5" fill="rgba(255,255,255,0.35)"/>
                    <rect x="58" y="112" width="118" height="7" rx="3.5" fill="rgba(255,255,255,0.2)"/>
                </g>
                <g class="illus-float-slow">
                    <rect x="250" y="66" width="126" height="128" rx="10" fill="#F2F0E9"/>
                    <rect x="264" y="82" width="60" height="8" rx="4" fill="#111111"/>
                    <rect x="264" y="102" width="98" height="38" rx="6" fill="#79BC68"/>
                    <path d="M276 128 L294 114 L310 122 L334 108 L350 116" stroke="#111111" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <rect x="264" y="152" width="98" height="8" rx="4" fill="rgba(17,17,17,0.2)"/>
                    <rect x="264" y="168" width="70" height="8" rx="4" fill="rgba(17,17,17,0.15)"/>
                </g>
                <rect x="44" y="150" width="88" height="44" rx="8" fill="#232323" stroke="rgba(255,255,255,0.12)"/>
                <rect x="56" y="164" width="44" height="7" rx="3.5" fill="#79BC68"/>
                <rect x="56" y="177" width="62" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
                <rect x="144" y="150" width="90" height="44" rx="8" fill="#232323" stroke="rgba(255,255,255,0.12)"/>
                <rect x="156" y="164" width="52" height="7" rx="3.5" fill="#FFFFFF"/>
                <rect x="156" y="177" width="64" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
            </svg>
        `
    },
    {
        tag: '02 / MOBILE APPLICATIONS',
        headlineBefore: 'SEAMLESS ',
        headlineHighlight: 'MOBILE APPS',
        headlineAfter: ' FOR iOS & ANDROID.',
        description:
            'Cross-platform mobile applications engineered for smooth everyday performance, real-time sync, and intuitive customer engagement.',
        stack: ['React Native', 'iOS & Android', 'Firebase', 'REST APIs'],
        subject: 'Mobile Application Project Inquiry',
        svg: `
            <svg class="illus-svg" viewBox="0 0 420 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mobile application UI illustration">
                <g class="illus-float">
                    <rect x="144" y="14" width="132" height="202" rx="22" fill="#1A1A1A" stroke="#79BC68" stroke-width="2"/>
                    <rect x="188" y="24" width="44" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
                    <rect x="156" y="42" width="108" height="46" rx="10" fill="#79BC68"/>
                    <rect x="166" y="53" width="56" height="8" rx="4" fill="#111111"/>
                    <rect x="166" y="67" width="84" height="7" rx="3.5" fill="rgba(17,17,17,0.55)"/>
                    <rect x="156" y="98" width="50" height="44" rx="8" fill="#262626"/>
                    <circle cx="181" cy="116" r="9" fill="#79BC68"/>
                    <rect x="214" y="98" width="50" height="44" rx="8" fill="#262626"/>
                    <circle cx="239" cy="116" r="9" fill="#F2F0E9"/>
                    <rect x="156" y="152" width="108" height="44" rx="8" fill="#F2F0E9"/>
                    <rect x="166" y="164" width="66" height="7" rx="3.5" fill="#111111"/>
                    <rect x="166" y="177" width="86" height="6" rx="3" fill="rgba(17,17,17,0.35)"/>
                </g>
                <g class="illus-float-slow">
                    <rect x="34" y="64" width="92" height="58" rx="10" fill="#F2F0E9"/>
                    <circle cx="52" cy="84" r="7" fill="#79BC68"/>
                    <rect x="66" y="80" width="46" height="7" rx="3.5" fill="#111111"/>
                    <rect x="46" y="100" width="66" height="6" rx="3" fill="rgba(17,17,17,0.3)"/>
                </g>
                <g class="illus-float-slow">
                    <rect x="294" y="104" width="96" height="60" rx="10" fill="#222222" stroke="rgba(255,255,255,0.2)"/>
                    <rect x="308" y="120" width="44" height="7" rx="3.5" fill="#79BC68"/>
                    <rect x="308" y="135" width="68" height="6" rx="3" fill="rgba(255,255,255,0.35)"/>
                    <rect x="308" y="147" width="50" height="6" rx="3" fill="rgba(255,255,255,0.2)"/>
                </g>
            </svg>
        `
    },
    {
        tag: '03 / AI & WORKFLOW AUTOMATION',
        headlineBefore: 'AUTOMATE ',
        headlineHighlight: 'SMART WORKFLOWS',
        headlineAfter: ' WITH PRACTICAL AI.',
        description:
            'Connect your tools, automate repetitive operations, and integrate practical AI assistants so your team works faster with fewer errors.',
        stack: ['Python', 'AI APIs', 'Webhooks', 'Node.js'],
        subject: 'AI & Business Automation Inquiry',
        svg: `
            <svg class="illus-svg" viewBox="0 0 420 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI workflow automation nodes illustration">
                <path class="illus-dash" d="M98 76 L180 115 M98 158 L180 115 M240 115 L322 76 M240 115 L322 158" stroke="#79BC68" stroke-width="2"/>
                <g class="illus-float">
                    <circle cx="210" cy="115" r="36" fill="#79BC68"/>
                    <circle cx="210" cy="115" r="22" fill="#111111"/>
                    <circle cx="210" cy="115" r="8" fill="#79BC68"/>
                </g>
                <g class="illus-float-slow">
                    <rect x="28" y="48" width="84" height="52" rx="10" fill="#1E1E1E" stroke="rgba(255,255,255,0.2)"/>
                    <rect x="40" y="64" width="44" height="7" rx="3.5" fill="#79BC68"/>
                    <rect x="40" y="78" width="58" height="6" rx="3" fill="rgba(255,255,255,0.3)"/>
                </g>
                <g class="illus-float-slow">
                    <rect x="28" y="132" width="84" height="52" rx="10" fill="#1E1E1E" stroke="rgba(255,255,255,0.2)"/>
                    <rect x="40" y="148" width="48" height="7" rx="3.5" fill="#F2F0E9"/>
                    <rect x="40" y="162" width="58" height="6" rx="3" fill="rgba(255,255,255,0.3)"/>
                </g>
                <g class="illus-float">
                    <rect x="308" y="48" width="84" height="52" rx="10" fill="#F2F0E9"/>
                    <rect x="320" y="64" width="48" height="7" rx="3.5" fill="#111111"/>
                    <rect x="320" y="78" width="58" height="6" rx="3" fill="rgba(17,17,17,0.35)"/>
                </g>
                <g class="illus-float">
                    <rect x="308" y="132" width="84" height="52" rx="10" fill="#F2F0E9"/>
                    <rect x="320" y="148" width="40" height="7" rx="3.5" fill="#111111"/>
                    <rect x="320" y="162" width="58" height="6" rx="3" fill="rgba(17,17,17,0.35)"/>
                </g>
            </svg>
        `
    },
    {
        tag: '04 / BRANDING & UI/UX DESIGN',
        headlineBefore: 'CRAFT ',
        headlineHighlight: 'STANDOUT BRANDS',
        headlineAfter: ' & PRODUCT INTERFACES.',
        description:
            'Human-centred UI/UX design systems, company profiles, logos, and interactive brochures built to earn trust and convert visitors.',
        stack: ['UI/UX Systems', 'Brand Identity', 'Photoshop', 'CorelDRAW'],
        subject: 'Branding & UI/UX Design Inquiry',
        svg: `
            <svg class="illus-svg" viewBox="0 0 420 230" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brand identity and UI/UX design system illustration">
                <g class="illus-float-slow">
                    <rect x="36" y="30" width="174" height="170" rx="14" fill="#F2F0E9"/>
                    <rect x="52" y="46" width="52" height="52" rx="12" fill="#79BC68"/>
                    <text x="78" y="80" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="24" fill="#111111">B</text>
                    <rect x="116" y="52" width="76" height="10" rx="5" fill="#111111"/>
                    <rect x="116" y="70" width="56" height="7" rx="3.5" fill="rgba(17,17,17,0.35)"/>
                    <rect x="52" y="114" width="142" height="1" fill="rgba(17,17,17,0.15)"/>
                    <circle cx="68" cy="142" r="14" fill="#111111"/>
                    <circle cx="104" cy="142" r="14" fill="#79BC68"/>
                    <circle cx="140" cy="142" r="14" fill="#FFFFFF" stroke="rgba(17,17,17,0.2)"/>
                    <rect x="52" y="170" width="110" height="8" rx="4" fill="rgba(17,17,17,0.25)"/>
                </g>
                <g class="illus-float">
                    <rect x="230" y="40" width="154" height="150" rx="14" fill="#1E1E1E" stroke="#79BC68" stroke-width="1.5"/>
                    <rect x="246" y="58" width="122" height="56" rx="8" fill="#79BC68"/>
                    <path d="M270 98 L296 72 L318 90 L338 74 L354 98 Z" fill="#111111"/>
                    <rect x="246" y="126" width="84" height="8" rx="4" fill="#FFFFFF"/>
                    <rect x="246" y="142" width="116" height="6" rx="3" fill="rgba(255,255,255,0.3)"/>
                    <rect x="246" y="158" width="64" height="16" rx="8" fill="#79BC68"/>
                </g>
            </svg>
        `
    }
];

const heroSlider = document.getElementById('hero-slider');
const heroSlideContent = document.getElementById('hero-slide-content');
const heroIllustrationStage = document.getElementById('hero-illustration-stage');
const heroSlideCounter = document.getElementById('hero-slide-counter');
const slideTabs = document.querySelectorAll('.builder-chip[data-slide]');
const heroPrevBtn = document.getElementById('hero-prev');
const heroNextBtn = document.getElementById('hero-next');

let activeSlide = 0;
let slideTimer = null;
let sliderPausedByUser = false;

function renderHeroSlide(index) {
    const slide = HERO_SLIDES[index];
    if (!heroSlideContent || !heroIllustrationStage || !slide) return;

    activeSlide = index;

    slideTabs.forEach((tab, i) => {
        const isActive = i === index;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });

    if (heroSlideCounter) {
        heroSlideCounter.textContent = `0${index + 1} / 0${HERO_SLIDES.length}`;
    }

    heroSlideContent.classList.remove('is-entering');
    heroIllustrationStage.classList.remove('is-entering');
    void heroSlideContent.offsetWidth;
    heroSlideContent.classList.add('is-entering');
    heroIllustrationStage.classList.add('is-entering');

    heroSlideContent.innerHTML = `
        <span class="hero-slide-tag">${slide.tag}</span>
        <h1 class="hero-headline">
            ${slide.headlineBefore}<span class="hero-highlight">${slide.headlineHighlight}</span>${slide.headlineAfter}
        </h1>
        <p class="hero-supporting">${slide.description}</p>
        <div class="hero-actions">
            <a href="work.html" class="pill-btn pill-btn--solid">
                <span>Explore Our Work</span>
                <span class="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a href="contact.html?project=${encodeURIComponent(slide.subject)}" class="pill-btn pill-btn--outline">
                <span>Start a Project</span>
                <span class="btn-arrow" aria-hidden="true">↗</span>
            </a>
        </div>
    `;

    heroIllustrationStage.innerHTML = `
        <div class="showcase-bar">
            <div class="showcase-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="showcase-label">BIGJUU TECH / SERVICE PREVIEW</span>
            <span class="showcase-live"><span class="live-pulse" aria-hidden="true"></span>Active</span>
        </div>
        ${slide.svg}
        <div class="showcase-stack">
            ${slide.stack.map((s) => `<span class="showcase-stack-pill">${s}</span>`).join('')}
        </div>
    `;
}

function startHeroAutoCycle() {
    if (sliderPausedByUser || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
        renderHeroSlide((activeSlide + 1) % HERO_SLIDES.length);
    }, 6000);
}

slideTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const idx = parseInt(tab.getAttribute('data-slide') || '0', 10);
        renderHeroSlide(idx);
        startHeroAutoCycle();
    });
});

if (heroPrevBtn) {
    heroPrevBtn.addEventListener('click', () => {
        renderHeroSlide((activeSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
        startHeroAutoCycle();
    });
}

if (heroNextBtn) {
    heroNextBtn.addEventListener('click', () => {
        renderHeroSlide((activeSlide + 1) % HERO_SLIDES.length);
        startHeroAutoCycle();
    });
}

if (heroSlider) {
    heroSlider.addEventListener('mouseenter', () => {
        heroSlider.classList.add('is-paused');
        clearInterval(slideTimer);
    });
    heroSlider.addEventListener('mouseleave', () => {
        heroSlider.classList.remove('is-paused');
        startHeroAutoCycle();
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
    renderHeroSlide(0);
    startHeroAutoCycle();
    prefillContactSubject();
    renderProjects();
    handleScroll();
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
});
