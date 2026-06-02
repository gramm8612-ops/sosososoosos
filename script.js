// ===== Navigation =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Scroll effect for navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
});

// Hamburger menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu on link click
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Active nav link updater
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navLinkItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===== Counter Animation =====
const counters = document.querySelectorAll('.stat-number');
let countersStarted = false;

function startCounters() {
    if (countersStarted) return;

    const aboutSection = document.getElementById('about');
    const rect = aboutSection.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
        countersStarted = true;
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            updateCounter();
        });
    }
}

window.addEventListener('scroll', startCounters);
startCounters();

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.service-card, .equipment-item, .gallery-item, .contact-item');

function revealOnScroll() {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// ===== Testimonials Slider =====
const track = document.querySelector('.testimonial-track');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
const totalSlides = 3;

function goToSlide(index) {
    currentSlide = index;
    const slideWidth = track.children[0].offsetWidth + 30;
    track.style.transform = 'translateX(-' + (index * slideWidth) + 'px)';

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
});

setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
}, 5000);

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = this.querySelector('.btn-primary');
    const btnText = btn.querySelector('span');
    const btnLoader = btn.querySelector('.btn-loader');

    btnText.style.opacity = '0';
    btnLoader.style.display = 'block';
    btn.disabled = true;

    setTimeout(() => {
        btnText.style.opacity = '1';
        btnLoader.style.display = 'none';
        btn.disabled = false;

        formSuccess.style.display = 'block';
        contactForm.reset();

        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 5000);
    }, 1500);
});

// ===== Parallax Effect for Hero =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = (scrolled * 0.5) + 'px';
    }
});

// ===== Gallery Lightbox =====
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const title = this.querySelector('.gallery-title').textContent;

        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-overlay"></div>
            <div class="lightbox-content">
                <img src="${img.src}" alt="${title}">
                <span class="lightbox-title">${title}</span>
                <button class="lightbox-close">&times;</button>
            </div>
        `;

        const style = document.createElement('style');
        style.textContent = `
            .lightbox {
                position: fixed;
                inset: 0;
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .lightbox-overlay {
                position: absolute;
                inset: 0;
                background: rgba(0,0,0,0.9);
                backdrop-filter: blur(10px);
            }
            .lightbox-content {
                position: relative;
                z-index: 2;
                max-width: 90vw;
                max-height: 90vh;
            }
            .lightbox-content img {
                max-width: 100%;
                max-height: 80vh;
                border-radius: 12px;
                object-fit: contain;
            }
            .lightbox-title {
                display: block;
                text-align: center;
                margin-top: 16px;
                color: white;
                font-size: 1.2rem;
                font-weight: 600;
            }
            .lightbox-close {
                position: absolute;
                top: -50px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 2.5rem;
                cursor: pointer;
                transition: color 0.3s;
            }
            .lightbox-close:hover { color: var(--primary); }
        `;

        document.head.appendChild(style);
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            lightbox.remove();
            style.remove();
            document.body.style.overflow = '';
        });

        lightbox.querySelector('.lightbox-overlay').addEventListener('click', () => {
            lightbox.remove();
            style.remove();
            document.body.style.overflow = '';
        });
    });
});

// ===== Sound Wave Animation on Scroll =====
const heroSoundWave = document.querySelector('.hero .sound-wave');
if (heroSoundWave) {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const opacity = Math.max(0, 1 - scrolled / 500);
        heroSoundWave.style.opacity = opacity;
    });
}

// ===== Navbar Hide/Show on Scroll Direction =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 200) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});