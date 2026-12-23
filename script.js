// ─── Constants ──────────────────────────────────────────────────────
const WHATSAPP_NUMBER = '2290190346201';
const CONTACT_EMAIL = 'flaviokougbadi2018@gmail.com';

// ─── i18n: FR / EN translations ─────────────────────────────────────
const translations = {
    fr: {
        // Navigation
        'nav.about': 'À propos',
        'nav.skills': 'Compétences',
        'nav.certifications': 'Certifications',
        'nav.projects': 'Projets',
        'nav.contact': 'Contact',
        'nav.cv': 'CV',

        // ARIA labels
        'aria.lang-toggle': 'Changer de langue',
        'aria.menu.open': 'Ouvrir le menu',
        'aria.menu.close': 'Fermer le menu',
        'aria.theme.light': 'Activer le mode clair',
        'aria.theme.dark': 'Activer le mode sombre',

        // Hero
        'hero.greeting': 'Bonjour, je suis',
        'hero.name': 'Flavio KOUGBADI',
        'hero.title': 'Étudiant en Informatique ',
        'hero.title.accent': 'orienté Data & IA',
        'hero.description': 'Étudiant en fin de 1ère année à Epitech Bénin, je m\'oriente vers la Data et l\'IA. Polyvalent, je réalise également du développement web et mobile assisté par l\'IA, et j\'automatise les tâches récurrentes pour résoudre des problèmes concrets.',
        'hero.cta.projects': 'Voir mes projets',
        'hero.cta.cv': 'Mon CV',

        // About
        'about.title': 'À propos',
        'about.p1': 'Étudiant en fin de première année à <strong>Epitech Bénin</strong>, je me spécialise progressivement en <strong>Data</strong> et <strong>Intelligence Artificielle</strong>. Grâce à la pédagogie par projets, j\'ai appris à livrer rapidement et proprement en autonomie comme en équipe.',
        'about.p2': 'Pour moi, coder sert à <strong>résoudre des problèmes concrets</strong> : automatisation Python, analyse prédictive, outils système Linux ou applications web et mobiles assistées par l\'IA.',
        'about.stat1.value': '1 an',
        'about.stat1.label': 'de code intensif',
        'about.stat2.value': '10+',
        'about.stat2.label': 'projets Epitech',
        'about.stat3.value': '5',
        'about.stat3.label': 'certifications',
        'about.cta': 'Télécharger mon CV',

        // Skills (no ranking badges)
        'skills.title': 'Compétences',
        'skills.g1.title': 'Data & IA',
        'skills.g1.desc': 'Modélisation prédictive (Tardis), analyse de données historiques et concepts d\'IA.',
        'skills.g2.title': 'Python & Automatisation',
        'skills.g2.desc': 'Scripts d\'automatisation pour processus récurrents, manipulation de données et algorithmique.',
        'skills.g3.title': 'Mobile & IA assistée',
        'skills.g3.desc': 'Conception et prototypage d\'applications mobiles de A à Z (Objectif Bac) assistés par l\'IA.',
        'skills.g4.title': 'Développement Web',
        'skills.g4.desc': 'Interfaces web responsives, dynamiques et modernes orientées expérience utilisateur.',
        'skills.g5.title': 'Langage C & C++',
        'skills.g5.desc': 'Programmation système Epitech : gestion mémoire, pointeurs et appels système Unix.',
        'skills.g6.title': 'Unix, Shell & SysAdmin',
        'skills.g6.desc': 'Scripting Bash, administration Linux, sécurisation SSH/Fail2ban et reverse proxy Caddy.',

        // Certifications
        'certs.title': 'Certifications',
        'certs.c1.title': 'Fondamentaux de la Cybersécurité',
        'certs.c1.issuer': 'IBM · Credly',
        'certs.c2.title': 'Maîtrise des Fondamentaux d\'Internet',
        'certs.c2.issuer': 'MTN Academy',
        'certs.c3.title': 'Développement Web',
        'certs.c3.issuer': 'Sololearn',
        'certs.c4.title': 'Introduction à C++',
        'certs.c4.issuer': 'Sololearn',
        'certs.c5.title': 'C intermédiaire',
        'certs.c5.issuer': 'Sololearn',
        'certs.verify': 'Vérifier',
        'certs.preview': 'Aperçu',
        'certs.modal.open': 'Ouvrir l\'original',
        'certs.modal.fallback': 'Impossible de charger l\'aperçu directement ici.',

        // Projects
        'projects.title': 'Projets',
        'projects.filter.all': 'Tous',
        'projects.filter.data': 'Data & IA',
        'projects.filter.system': 'C & Système',
        'projects.filter.app': 'App & Mobile',
        'projects.badge.featured': 'Projet phare',
        'projects.p1.desc': 'Recréation du jeu Duck Hunt en CSFML : gestion des fenêtres, sprites, événements et animations.',
        'projects.p2.desc': 'Simulation 2D d\'un radar aérien avec Quadtree pour optimiser la détection des collisions entre avions.',
        'projects.p3.desc': 'Recodage de la commande Linux <code>top</code> avec parsing temps réel de <code>/proc</code> pour suivre les ressources.',
        'projects.p4.desc': 'Interpréteur de commandes Unix complet : pipes, redirections, variables d\'environnement et éditeur de ligne.',
        'projects.p5.desc': 'Premier projet Data Science : modèle prédictif de retards de trains basé sur l\'analyse de données historiques de la SNCF (Pandas, Scikit-learn, Matplotlib).',
        'projects.p6.desc': 'App mobile conçue de A à Z avec l\'IA pour aider mon cousin à réviser l\'Histoire-Géographie la veille du Bac.',
        'projects.p7.desc': 'Serveurs SSH et multimédia (Rocky OS, Jellyfin), sécurisation Fail2ban et reverse proxy Caddy.',
        'projects.tag.maths': 'Maths',
        'projects.tag.system': 'Système',
        'projects.tag.ml': 'Machine Learning',
        'projects.tag.ds': 'Data Science',
        'projects.tag.mobile': 'Mobile App',
        'projects.tag.ai': 'IA Assistée',
        'projects.tag.security': 'Sécurité',
        'projects.more.title': 'Plus sur GitHub',
        'projects.more.desc': 'Découvrez l\'ensemble de mes dépôts, scripts Python et projets Epitech.',
        'projects.more.cta': 'Explorer le profil',

        // Contact
        'contact.title': 'Discutons de votre projet',
        'contact.text': 'Intéressé par la Data, l\'IA ou le développement d\'outils concrets ? N\'hésitez pas à m\'écrire pour échanger autour d\'un projet, d\'une collaboration ou d\'une question.',
        'contact.whatsapp.sub': 'Réponse rapide · +229 01 90 34 62 01',
        'contact.whatsapp.default': 'Bonjour Flavio, j\'ai visité votre portfolio et j\'aimerais échanger avec vous à propos d\'une opportunité !',
        'contact.form.name': 'Nom',
        'contact.form.name.ph': 'Votre nom',
        'contact.form.email': 'Email',
        'contact.form.email.ph': 'vous@exemple.com',
        'contact.form.subject': 'Sujet',
        'contact.form.subject.ph': 'Projet, collaboration, question...',
        'contact.form.message': 'Message',
        'contact.form.message.ph': 'Bonjour Flavio, j\'aimerais discuter de...',
        'contact.form.submit': 'Envoyer par email',
        'contact.form.whatsapp': 'Via WhatsApp',
        'contact.form.error.required': 'Veuillez remplir tous les champs avant d\'envoyer.',
        'contact.form.error.email': 'Veuillez entrer une adresse email valide.',
        'contact.form.success.mail': 'Votre application email s\'est ouverte avec le message prêt à envoyer !',
        'contact.form.success.wa': 'WhatsApp s\'est ouvert avec votre message pré-rempli.',

        // Blogs
        'blogs.title': 'Blogs',
        'blogs.intro': 'Retrouvez ici mes articles et retours d\'expérience, du plus récent au plus ancien.',
        'blogs.empty': 'Aucun blog publié pour le moment. Revenez bientôt !',

        // Footer
        'footer': '&copy; 2026 Flavio KOUGBADI. Conçu et développé avec passion.',
        'footer.blogs': 'Blogs'
    },

    en: {
        // Navigation
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.certifications': 'Certifications',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'nav.cv': 'Resume',

        // ARIA labels
        'aria.lang-toggle': 'Switch language',
        'aria.menu.open': 'Open menu',
        'aria.menu.close': 'Close menu',
        'aria.theme.light': 'Switch to light mode',
        'aria.theme.dark': 'Switch to dark mode',

        // Hero
        'hero.greeting': 'Hello, I am',
        'hero.name': 'Flavio KOUGBADI',
        'hero.title': 'Computer Science Student ',
        'hero.title.accent': 'Data & AI focused',
        'hero.description': 'First-year student at Epitech Bénin focusing on Data and AI. Versatile, I also build web and mobile apps with AI assistance, and automate repetitive tasks to solve concrete problems.',
        'hero.cta.projects': 'View my projects',
        'hero.cta.cv': 'My Resume',

        // About
        'about.title': 'About',
        'about.p1': 'First-year student at <strong>Epitech Bénin</strong>, actively focusing on <strong>Data</strong> and <strong>Artificial Intelligence</strong>. Through project-based learning, I learned to ship cleanly both independently and in teams.',
        'about.p2': 'To me, code exists to <strong>solve concrete problems</strong>: Python automation, predictive analytics, Linux system tools, and AI-assisted web & mobile apps.',
        'about.stat1.value': '1 year',
        'about.stat1.label': 'intensive coding',
        'about.stat2.value': '10+',
        'about.stat2.label': 'Epitech projects',
        'about.stat3.value': '5',
        'about.stat3.label': 'certifications',
        'about.cta': 'Download my Resume',

        // Skills
        'skills.title': 'Skills',
        'skills.g1.title': 'Data & AI',
        'skills.g1.desc': 'Predictive modeling (Tardis), historical data analysis, and AI fundamentals.',
        'skills.g2.title': 'Python & Automation',
        'skills.g2.desc': 'Automation scripts for repetitive workflows, data manipulation, and algorithms.',
        'skills.g3.title': 'Mobile & AI-assisted',
        'skills.g3.desc': 'End-to-end mobile app prototyping (Objectif Bac) powered by AI tools and APIs.',
        'skills.g4.title': 'Web Development',
        'skills.g4.desc': 'Responsive, dynamic, and modern web interfaces focused on user experience.',
        'skills.g5.title': 'C & C++',
        'skills.g5.desc': 'Epitech systems programming: memory management, pointers, and Unix system calls.',
        'skills.g6.title': 'Unix, Shell & SysAdmin',
        'skills.g6.desc': 'Bash scripting, Linux administration, SSH/Fail2ban hardening, and Caddy reverse proxy.',

        // Certifications
        'certs.title': 'Certifications',
        'certs.c1.title': 'Cybersecurity Fundamentals',
        'certs.c1.issuer': 'IBM · Credly',
        'certs.c2.title': 'Internet Fundamentals Mastery',
        'certs.c2.issuer': 'MTN Academy',
        'certs.c3.title': 'Web Development',
        'certs.c3.issuer': 'Sololearn',
        'certs.c4.title': 'Introduction to C++',
        'certs.c4.issuer': 'Sololearn',
        'certs.c5.title': 'Intermediate C',
        'certs.c5.issuer': 'Sololearn',
        'certs.verify': 'Verify',
        'certs.preview': 'Preview',
        'certs.modal.open': 'Open original',
        'certs.modal.fallback': 'Unable to load the preview directly here.',

        // Projects
        'projects.title': 'Projects',
        'projects.filter.all': 'All',
        'projects.filter.data': 'Data & AI',
        'projects.filter.system': 'C & Systems',
        'projects.filter.app': 'App & Mobile',
        'projects.badge.featured': 'Featured',
        'projects.p1.desc': 'Duck Hunt remake in CSFML: window management, sprites, events, and animations.',
        'projects.p2.desc': '2D air traffic control radar simulation with a Quadtree for fast collision detection.',
        'projects.p3.desc': 'Linux <code>top</code> reimplementation parsing <code>/proc</code> in real time to monitor resources.',
        'projects.p4.desc': 'Full Unix shell interpreter: pipes, redirections, environment variables, and line editing.',
        'projects.p5.desc': 'First Data Science project: predictive model for train delays using historical SNCF data (Pandas, Scikit-learn, Matplotlib).',
        'projects.p6.desc': 'Mobile app built end-to-end with AI assistance to help my cousin revise History-Geography before his Bac exam.',
        'projects.p7.desc': 'SSH & media servers (Rocky OS, Jellyfin), Fail2ban hardening, and Caddy reverse proxy.',
        'projects.tag.maths': 'Math',
        'projects.tag.system': 'System',
        'projects.tag.ml': 'Machine Learning',
        'projects.tag.ds': 'Data Science',
        'projects.tag.mobile': 'Mobile App',
        'projects.tag.ai': 'AI-Assisted',
        'projects.tag.security': 'Security',
        'projects.more.title': 'More on GitHub',
        'projects.more.desc': 'Explore all my repositories, Python scripts, and Epitech projects.',
        'projects.more.cta': 'Browse profile',

        // Contact
        'contact.title': 'Let\'s talk about your project',
        'contact.text': 'Interested in Data, AI, or building practical software? Feel free to reach out to discuss a project, a collaboration, or just ask a question.',
        'contact.whatsapp.sub': 'Fast reply · +229 01 90 34 62 01',
        'contact.whatsapp.default': 'Hello Flavio, I visited your portfolio and would love to discuss an opportunity with you!',
        'contact.form.name': 'Name',
        'contact.form.name.ph': 'Your name',
        'contact.form.email': 'Email',
        'contact.form.email.ph': 'you@example.com',
        'contact.form.subject': 'Subject',
        'contact.form.subject.ph': 'Project, collaboration, question...',
        'contact.form.message': 'Message',
        'contact.form.message.ph': 'Hello Flavio, I would like to discuss...',
        'contact.form.submit': 'Send via email',
        'contact.form.whatsapp': 'Via WhatsApp',
        'contact.form.error.required': 'Please fill in all fields before sending.',
        'contact.form.error.email': 'Please enter a valid email address.',
        'contact.form.success.mail': 'Your email app opened with the message ready to send!',
        'contact.form.success.wa': 'WhatsApp opened with your pre-filled message.',

        // Blogs
        'blogs.title': 'Blogs',
        'blogs.intro': 'Find my articles and experience reports here, from most recent to oldest.',
        'blogs.empty': 'No blog published yet. Check back soon!',

        // Footer
        'footer': '&copy; 2026 Flavio KOUGBADI. Designed and developed with passion.',
        'footer.blogs': 'Blogs'
    }
};

// ─── Language & Theme helpers ───────────────────────────────────────
let currentLang = (() => {
    try {
        return localStorage.getItem('lang') || 'fr';
    } catch (_) {
        return 'fr';
    }
})();

function getWhatsAppUrl(text) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function applyTheme(theme, persist = true) {
    document.documentElement.setAttribute('data-theme', theme);

    if (persist) {
        try { localStorage.setItem('theme', theme); } catch (_) {}
    }

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (!themeBtn) return;

    const isLight = theme === 'light';
    const icon = themeBtn.querySelector('i');
    if (icon) {
        icon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }

    const dict = translations[currentLang] || translations.fr;
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.setAttribute('aria-label', dict[isLight ? 'aria.theme.dark' : 'aria.theme.light']);
}

function applyTranslations(lang) {
    currentLang = lang;
    try { localStorage.setItem('lang', lang); } catch (_) {}
    document.documentElement.lang = lang;

    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (dict[key] !== undefined) {
            el.setAttribute('aria-label', dict[key]);
        }
    });

    // Update suggested WhatsApp greeting links for current language
    const defaultWaUrl = getWhatsAppUrl(dict['contact.whatsapp.default']);
    document.querySelectorAll('.js-whatsapp-link').forEach(link => {
        link.setAttribute('href', defaultWaUrl);
    });

    const langCurrent = document.querySelector('.lang-current');
    if (langCurrent) {
        langCurrent.textContent = lang === 'fr' ? 'EN' : 'FR';
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    const navEl = document.getElementById('mobile-nav');
    if (menuBtn) {
        const isOpen = navEl && navEl.classList.contains('open');
        menuBtn.setAttribute('aria-label', isOpen ? dict['aria.menu.close'] : dict['aria.menu.open']);
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(currentTheme, false);
}

applyTranslations(currentLang);

document.addEventListener('DOMContentLoaded', () => {
    // ─── Mobile nav ─────────────────────────────────────────────────
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavClose = document.getElementById('mobile-nav-close');
    const navOverlay = document.getElementById('nav-overlay');

    function openMenu() {
        if (!mobileNav || !navOverlay || !menuBtn) return;
        mobileNav.classList.add('open');
        mobileNav.setAttribute('aria-hidden', 'false');
        navOverlay.classList.add('open');
        menuBtn.setAttribute('aria-expanded', 'true');
        const icon = menuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-xmark';
        document.body.classList.add('menu-open');
        document.documentElement.classList.add('menu-open');
    }

    function closeMenu() {
        if (!mobileNav || !navOverlay || !menuBtn) return;
        mobileNav.classList.remove('open');
        mobileNav.setAttribute('aria-hidden', 'true');
        navOverlay.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        const icon = menuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
        document.body.classList.remove('menu-open');
        document.documentElement.classList.remove('menu-open');
    }

    if (menuBtn && mobileNav && navOverlay) {
        menuBtn.addEventListener('click', () => {
            mobileNav.classList.contains('open') ? closeMenu() : openMenu();
        });
        if (mobileNavClose) {
            mobileNavClose.addEventListener('click', closeMenu);
        }
        navOverlay.addEventListener('click', closeMenu);
        mobileNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
                closeMenu();
            }
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
                closeMenu();
            }
        });
    }

    // ─── Language toggle ─────────────────────────────────────────────
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            applyTranslations(currentLang === 'fr' ? 'en' : 'fr');
        });
    }

    // ─── Theme toggle ───────────────────────────────────────────────
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            applyTheme(currentTheme === 'light' ? 'dark' : 'light');
        });
    }

    const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
    const onSystemThemeChange = (event) => {
        let savedTheme = null;
        try { savedTheme = localStorage.getItem('theme'); } catch (_) {}
        if (!savedTheme) {
            applyTheme(event.matches ? 'light' : 'dark', false);
        }
    };
    if (systemTheme.addEventListener) {
        systemTheme.addEventListener('change', onSystemThemeChange);
    } else if (systemTheme.addListener) {
        systemTheme.addListener(onSystemThemeChange);
    }

    // ─── Blob parallax ──────────────────────────────────────────────
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        const blob1 = document.querySelector('.blob-1');
        const blob2 = document.querySelector('.blob-2');

        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            if (blob1) blob1.style.transform = `translate(${x * 32}px, ${y * 32}px)`;
            if (blob2) blob2.style.transform = `translate(${-x * 32}px, ${-y * 32}px)`;
        });
    }

    // ─── Navbar scroll & active link ────────────────────────────────
    const navbar = document.querySelector('.navbar');
    function highlightNavLink() {
        const sections = document.querySelectorAll('main section');
        const navLinks = document.querySelectorAll('.nav-link');
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 160) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }

    function updateNavbar() {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
        highlightNavLink();
    }
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // ─── Scroll reveal ──────────────────────────────────────────────
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        reveals.forEach(el => revealObserver.observe(el));
    }

    // ─── Smooth scrolling ───────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ─── Certifications horizontal carousel ─────────────────────────
    const certsTrack = document.getElementById('certifications-track');
    const certsPrev = document.getElementById('certs-prev');
    const certsNext = document.getElementById('certs-next');

    if (certsTrack && certsPrev && certsNext) {
        const updateCertButtons = () => {
            const maxScroll = certsTrack.scrollWidth - certsTrack.clientWidth;
            certsPrev.disabled = certsTrack.scrollLeft <= 2;
            certsNext.disabled = certsTrack.scrollLeft >= maxScroll - 2;
        };

        const scrollAmount = () => Math.max(280, certsTrack.clientWidth * 0.7);
        certsPrev.addEventListener('click', () => {
            certsTrack.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
        });
        certsNext.addEventListener('click', () => {
            certsTrack.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
        });
        certsTrack.addEventListener('scroll', updateCertButtons, { passive: true });
        window.addEventListener('resize', updateCertButtons);
        updateCertButtons();
    }

    // ─── Certificate preview modal ──────────────────────────────────
    const certModal = document.getElementById('cert-modal');
    const certModalBackdrop = document.getElementById('cert-modal-backdrop');
    const certModalClose = document.getElementById('cert-modal-close');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalIssuer = document.getElementById('cert-modal-issuer');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalFallback = document.getElementById('cert-modal-fallback');
    const certModalExternal = document.getElementById('cert-modal-external');

    function closeCertModal() {
        if (!certModal) return;
        certModal.hidden = true;
        document.body.classList.remove('menu-open');
    }

    if (certModal && certModalImg && certModalFallback) {
        certModalImg.addEventListener('error', () => {
            certModalImg.hidden = true;
            certModalFallback.hidden = false;
        });

        certModalImg.addEventListener('load', () => {
            certModalImg.hidden = false;
            certModalFallback.hidden = true;
        });

        document.querySelectorAll('.cert-preview-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const title = btn.getAttribute('data-cert-title') || '';
                const issuer = btn.getAttribute('data-cert-issuer') || '';
                const imgUrl = btn.getAttribute('data-cert-img') || '';
                const extUrl = btn.getAttribute('data-cert-url') || imgUrl;

                if (certModalTitle) certModalTitle.textContent = title;
                if (certModalIssuer) certModalIssuer.textContent = issuer;
                if (certModalExternal) certModalExternal.setAttribute('href', extUrl);

                certModalFallback.hidden = true;
                certModalImg.hidden = false;
                certModalImg.src = imgUrl;
                certModalImg.alt = title;

                certModal.hidden = false;
                document.body.classList.add('menu-open');
            });
        });

        if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
        if (certModalBackdrop) certModalBackdrop.addEventListener('click', closeCertModal);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !certModal.hidden) closeCertModal();
        });
    }

    // ─── Project category filters ───────────────────────────────────
    const filterPills = document.querySelectorAll('.filter-pill');
    const projectCards = document.querySelectorAll('#projects-grid .project-card');

    if (filterPills.length && projectCards.length) {
        filterPills.forEach(pill => {
            pill.addEventListener('click', () => {
                const filter = pill.getAttribute('data-filter');
                filterPills.forEach(p => p.classList.toggle('active', p === pill));

                projectCards.forEach(card => {
                    const cats = (card.getAttribute('data-category') || '').split(/\s+/);
                    const isCta = cats.includes('all-cta');
                    const show = filter === 'all' ? true : (!isCta && cats.includes(filter));
                    card.hidden = !show;
                });
            });
        });
    }

    // ─── Copy email button ──────────────────────────────────────────
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.getAttribute('data-email') || CONTACT_EMAIL;
            const icon = copyEmailBtn.querySelector('i');
            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.classList.add('copied');
                if (icon) icon.className = 'fa-solid fa-check';
                setTimeout(() => {
                    copyEmailBtn.classList.remove('copied');
                    if (icon) icon.className = 'fa-regular fa-copy';
                }, 1800);
            } catch (_) {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    // ─── Contact form (Email + WhatsApp) ────────────────────────────
    const contactForm = document.getElementById('contact-form');
    const sendWaBtn = document.getElementById('send-whatsapp-btn');
    const feedbackEl = document.getElementById('form-feedback');

    function setFeedback(text, isError = false) {
        if (!feedbackEl) return;
        feedbackEl.textContent = text;
        feedbackEl.classList.toggle('error', isError);
    }

    function getFormValues() {
        return {
            name: (document.getElementById('contact-name')?.value || '').trim(),
            email: (document.getElementById('contact-email')?.value || '').trim(),
            subject: (document.getElementById('contact-subject')?.value || '').trim(),
            message: (document.getElementById('contact-message')?.value || '').trim()
        };
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const dict = translations[currentLang] || translations.fr;
            const { name, email, subject, message } = getFormValues();

            if (!name || !email || !subject || !message) {
                setFeedback(dict['contact.form.error.required'], true);
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setFeedback(dict['contact.form.error.email'], true);
                return;
            }

            const body = currentLang === 'fr'
                ? `Bonjour Flavio,\n\n${message}\n\n— ${name}\nEmail : ${email}`
                : `Hello Flavio,\n\n${message}\n\n— ${name}\nEmail: ${email}`;

            const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            setFeedback(dict['contact.form.success.mail'], false);
            window.location.href = mailtoUrl;
        });
    }

    if (sendWaBtn) {
        sendWaBtn.addEventListener('click', () => {
            const dict = translations[currentLang] || translations.fr;
            const { name, subject, message } = getFormValues();

            let waText;
            if (message) {
                const intro = name
                    ? (currentLang === 'fr' ? `Bonjour Flavio, je suis ${name}.` : `Hello Flavio, I'm ${name}.`)
                    : (currentLang === 'fr' ? 'Bonjour Flavio,' : 'Hello Flavio,');
                const subjLine = subject
                    ? (currentLang === 'fr' ? `\nSujet : ${subject}` : `\nSubject: ${subject}`)
                    : '';
                waText = `${intro}${subjLine}\n\n${message}`;
            } else {
                waText = dict['contact.whatsapp.default'];
            }

            setFeedback(dict['contact.form.success.wa'], false);
            window.open(getWhatsAppUrl(waText), '_blank', 'noopener,noreferrer');
        });
    }
});
