/* ============================================
   AL QAHWA HOUSE – JAVASCRIPT
   Bilingual toggle, scroll animations, nav
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- State ----
    let currentLang = 'en';

    // ---- DOM Elements ----
    const html        = document.documentElement;
    const navbar      = document.getElementById('navbar');
    const hamburger   = document.getElementById('hamburger');
    const navLinks    = document.getElementById('navLinks');
    const langToggle  = document.getElementById('langToggle');
    const allBilingual = document.querySelectorAll('[data-en]');


    /* =========================================
       1. BILINGUAL TOGGLE (EN ↔ AR)
       ========================================= */
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';

        // Set direction
        html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
        html.setAttribute('lang', currentLang);

        // Swap all text content
        allBilingual.forEach(el => {
            const text = el.getAttribute(`data-${currentLang}`);
            if (text) {
                // Check if element uses innerHTML (for <br> tags)
                if (text.includes('<br>') || text.includes('<br/>')) {
                    el.innerHTML = text;
                } else {
                    el.textContent = text;
                }
            }
        });

        // Toggle Arabic title visibility
        const arabicTitle = document.querySelector('.hero-arabic-title');
        if (arabicTitle) {
            arabicTitle.style.display = currentLang === 'ar' ? 'none' : 'block';
        }

        // Close mobile menu if open
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });


    /* =========================================
       2. NAVBAR SCROLL BEHAVIOR
       ========================================= */
    let lastScroll = 0;

    function handleNavScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();


    /* =========================================
       3. MOBILE HAMBURGER MENU
       ========================================= */
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) &&
            !hamburger.contains(e.target) &&
            navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });


    /* =========================================
       4. SMOOTH SCROLL FOR NAV LINKS
       ========================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                const navHeight = navbar.offsetHeight;
                const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 20;

                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* =========================================
       5. SCROLL REVEAL ANIMATIONS
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation for grid children
                const delay = entry.target.closest('.drinks-grid, .events-grid, .gallery-grid')
                    ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100
                    : 0;

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    /* =========================================
       6. PARALLAX-LIKE HERO SUBTLE EFFECT
       ========================================= */
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');

    function heroParallax() {
        if (!hero || !heroContent) return;
        const scrollY = window.scrollY;
        const heroH = hero.offsetHeight;

        if (scrollY < heroH) {
            const progress = scrollY / heroH;
            heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
            heroContent.style.opacity = 1 - progress * 1.2;
        }
    }

    window.addEventListener('scroll', heroParallax, { passive: true });


    /* =========================================
       7. GALLERY LIGHTBOX (Simple overlay)
       ========================================= */
    const galleryItems = document.querySelectorAll('.gallery-item img');

    // Create lightbox element
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = '<div class="lightbox-backdrop"></div><img class="lightbox-img" src="" alt="">';
    document.body.appendChild(lightbox);

    // Style lightbox
    const lightboxStyles = document.createElement('style');
    lightboxStyles.textContent = `
        .lightbox {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.4s ease;
            cursor: zoom-out;
        }
        .lightbox.active {
            opacity: 1;
            visibility: visible;
        }
        .lightbox-backdrop {
            position: absolute;
            inset: 0;
            background: rgba(44, 24, 16, 0.92);
            backdrop-filter: blur(10px);
        }
        .lightbox-img {
            position: relative;
            max-width: 85vw;
            max-height: 85vh;
            object-fit: contain;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            transform: scale(0.9);
            transition: transform 0.4s ease;
        }
        .lightbox.active .lightbox-img {
            transform: scale(1);
        }
    `;
    document.head.appendChild(lightboxStyles);

    const lightboxImg = lightbox.querySelector('.lightbox-img');

    galleryItems.forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

});
