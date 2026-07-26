// =========================
// NAVBAR: toggle + scroll style
// =========================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('siteHeader');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('active'));
    });
}

// tandai menu navbar yang aktif sesuai halaman saat ini
if (navMenu) {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navMenu.querySelectorAll('a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

const toggleHeaderStyle = () => {
    if (!header) return;
    if (window.scrollY > 40) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
};
toggleHeaderStyle();
window.addEventListener('scroll', toggleHeaderStyle);

// =========================
// IMAGE FALLBACK
// jika file gambar (images/...) belum tersedia,
// tampilkan placeholder halus alih-alih ikon rusak
// =========================
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function handler() {
        const wrapper = this.closest('.img-wrap, .frame, figure') || this.parentElement;
        if (wrapper) wrapper.classList.add('img-fallback');
        this.removeEventListener('error', handler);
    });
});

// =========================
// MENU TABS (filter kategori)
// =========================
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCards = document.querySelectorAll('.menu-card');

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;

        menuCards.forEach(card => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('show', match);
        });
    });
});

// =========================
// GALLERY LIGHTBOX
// =========================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-grid figure img').forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
}
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.classList.remove('active');
    });
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox) lightbox.classList.remove('active');
});

// =========================
// TESTIMONIAL SLIDER
// =========================
const track = document.getElementById('testimonialTrack');
const dotsWrap = document.getElementById('sliderDots');

if (track && dotsWrap) {
    const slides = track.children.length;
    let current = 0;

    for (let i = 0; i < slides; i++) {
        const dot = document.createElement('button');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
    }

    function goTo(index) {
        current = index;
        track.style.transform = `translateX(-${current * 100}%)`;
        [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === current));
    }

    let autoplay = setInterval(() => {
        goTo((current + 1) % slides);
    }, 5000);

    dotsWrap.addEventListener('click', () => {
        clearInterval(autoplay);
        autoplay = setInterval(() => goTo((current + 1) % slides), 5000);
    });
}

// =========================
// CONTACT FORM (demo submit)
// =========================
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formNote.classList.add('show');
        contactForm.reset();
        setTimeout(() => formNote.classList.remove('show'), 4000);
    });
}
