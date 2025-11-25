// Main JavaScript Logic

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initPortfolioGrid();
    initAutoScroll();
    initBackToTop();
    initLightbox();
});

// --- Mobile Menu Toggle ---
function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!menuToggle) return;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking nav links
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// --- Theme Toggle ---
function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const icons = {
        light: document.querySelector('.theme-icon.sun'),
        dark: document.querySelector('.theme-icon.moon'),
        auto: document.querySelector('.theme-icon.auto')
    };

    // States: 'auto' -> 'light' -> 'dark' -> 'auto'
    const states = ['auto', 'light', 'dark'];

    // Get current state from storage or default to auto
    let currentState = localStorage.getItem('themeState') || 'auto';

    function applyTheme(state) {
        // Update icons
        Object.values(icons).forEach(icon => icon.style.display = 'none');
        icons[state].style.display = 'block';

        // Apply theme
        if (state === 'auto') {
            const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', systemDark ? 'dark' : 'light');
        } else {
            document.documentElement.setAttribute('data-theme', state);
        }

        // Save state
        localStorage.setItem('themeState', state);
    }

    // Initial apply
    applyTheme(currentState);

    // Toggle handler
    toggleBtn.addEventListener('click', () => {
        const currentIndex = states.indexOf(currentState);
        const nextIndex = (currentIndex + 1) % states.length;
        currentState = states[nextIndex];
        applyTheme(currentState);
    });

    // Listen for system changes if in auto mode
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (currentState === 'auto') {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });
}

// --- Portfolio Grid Population & Filtering ---
function initPortfolioGrid() {
    const grids = document.querySelectorAll('.gallery-grid');
    const filterBtns = document.querySelectorAll('.category-link');
    const sections = document.querySelectorAll('.gallery-section');

    // Populate Grids
    grids.forEach(grid => {
        const category = grid.dataset.category;
        const count = parseInt(grid.dataset.count);
        const prefix = grid.dataset.prefix;

        if (!category || !count || !prefix) return;

        for (let i = 1; i <= count; i++) {
            const item = document.createElement('div');
            item.className = 'gallery-item';

            const img = document.createElement('img');
            img.src = `/assets/${category}/${prefix}-${i}.jpeg`;
            img.alt = `${category} ${i}`;
            img.loading = 'lazy';

            img.onerror = function () {
                this.src = `/assets/${category}/${prefix}-${i}.jpg`;
                this.onerror = null;
            };

            item.appendChild(img);
            grid.appendChild(item);
            item.addEventListener('click', () => openLightbox(img.src));
        }
    });

    // Filtering Logic
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                sections.forEach(section => {
                    if (filter === 'all') {
                        section.style.display = 'block';
                    } else {
                        if (section.id === filter) {
                            section.style.display = 'block';
                        } else {
                            section.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
}

// --- Homepage Auto Scroll ---
function initAutoScroll() {
    const wrapper = document.getElementById('scrollingWrapper');
    if (!wrapper) return;

    const content = wrapper.innerHTML;
    wrapper.innerHTML += content;

    // Add click event to redirect to portfolio
    const items = wrapper.querySelectorAll('.scroll-item'); // Re-query to get duplicates
    items.forEach(item => {
        item.addEventListener('click', () => {
            window.location.href = '/portfolio.html';
        });
    });
}

// --- Back to Top Button ---
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- Lightbox ---
function initLightbox() {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.9);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    cursor: zoom-out;
  `;

    const img = document.createElement('img');
    img.style.cssText = `
    max-width: 90%;
    max-height: 90%;
    object-fit: contain;
    border-radius: 4px;
    box-shadow: 0 0 20px rgba(0,0,0,0.5);
  `;

    lightbox.appendChild(img);
    document.body.appendChild(lightbox);

    lightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    window.openLightbox = (src) => {
        img.src = src;
        lightbox.style.display = 'flex';
    };
}
