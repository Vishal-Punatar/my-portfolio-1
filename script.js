const root = document.documentElement;
const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const themeToggle = document.querySelector('[data-theme-toggle]');
const scrollProgress = document.querySelector('[data-scroll-progress]');
const cursorGlow = document.querySelector('[data-cursor-glow]');

const savedTheme = localStorage.getItem('portfolio-theme');
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

root.dataset.theme = savedTheme || preferredTheme;

themeToggle?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    localStorage.setItem('portfolio-theme', nextTheme);
});

menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    nav?.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        menuToggle?.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
    });
});

const updateHeader = () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);

    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress?.style.setProperty('transform', `scaleX(${progress})`);
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => {
    revealObserver.observe(element);
});

document.querySelector('[data-year]').textContent = String(new Date().getFullYear());

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        nav?.querySelectorAll('a').forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, {
    rootMargin: '-30% 0px -55%',
    threshold: 0,
});

document.querySelectorAll('main section[id]').forEach((section) => {
    sectionObserver.observe(section);
});

document.querySelectorAll('.button, .theme-toggle').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const bounds = element.getBoundingClientRect();
        const x = event.clientX - bounds.left - bounds.width / 2;
        const y = event.clientY - bounds.top - bounds.height / 2;

        element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });

    element.addEventListener('pointerleave', () => {
        element.style.transform = '';
    });
});

if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let cursorFrame;

    window.addEventListener('pointermove', (event) => {
        cursorGlow.classList.add('visible');

        cancelAnimationFrame(cursorFrame);
        cursorFrame = requestAnimationFrame(() => {
            cursorGlow.style.transform = `translate3d(${event.clientX - 240}px, ${event.clientY - 240}px, 0)`;
        });
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', () => {
        cursorGlow.classList.remove('visible');
    });
}

const portrait = document.querySelector('[data-portrait]');

portrait?.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const bounds = portrait.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    portrait.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 6}deg)`;
});

portrait?.addEventListener('pointerleave', () => {
    portrait.style.transform = '';
});
