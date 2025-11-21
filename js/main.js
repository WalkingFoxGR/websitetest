// Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Portfolio Data - This will be loaded from CMS
let portfolioItems = [
    {
        id: 1,
        title: "Sunset Wedding",
        category: "wedding",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070",
        description: "A beautiful sunset ceremony"
    },
    {
        id: 2,
        title: "Corporate Headshots",
        category: "portrait",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974",
        description: "Professional business portraits"
    },
    {
        id: 3,
        title: "Mountain Landscape",
        category: "landscape",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070",
        description: "Breathtaking mountain views"
    },
    {
        id: 4,
        title: "Garden Wedding",
        category: "wedding",
        image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070",
        description: "Romantic garden ceremony"
    },
    {
        id: 5,
        title: "Family Portrait",
        category: "portrait",
        image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070",
        description: "Capturing family moments"
    },
    {
        id: 6,
        title: "Ocean Sunset",
        category: "landscape",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073",
        description: "Golden hour by the sea"
    },
    {
        id: 7,
        title: "Conference Event",
        category: "events",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070",
        description: "Corporate event coverage"
    },
    {
        id: 8,
        title: "Newborn Session",
        category: "portrait",
        image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=2044",
        description: "Precious newborn moments"
    },
    {
        id: 9,
        title: "Northern Lights",
        category: "landscape",
        image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?q=80&w=2070",
        description: "Aurora borealis photography"
    }
];

// Load portfolio items from localStorage if available (from CMS)
function loadPortfolioFromStorage() {
    const stored = localStorage.getItem('portfolioItems');
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                portfolioItems = parsed;
            }
        } catch (e) {
            console.error('Error loading portfolio from storage:', e);
        }
    }
}

// Load about content from localStorage
function loadAboutContent() {
    const aboutContent = localStorage.getItem('aboutContent');
    const aboutImage = localStorage.getItem('aboutImage');

    if (aboutContent) {
        document.getElementById('aboutContent').innerHTML = aboutContent;
    }

    if (aboutImage) {
        document.getElementById('aboutImage').src = aboutImage;
    }
}

// Load contact info from localStorage
function loadContactInfo() {
    const email = localStorage.getItem('contactEmail');
    const phone = localStorage.getItem('contactPhone');
    const location = localStorage.getItem('contactLocation');

    if (email) document.getElementById('contactEmail').textContent = email;
    if (phone) document.getElementById('contactPhone').textContent = phone;
    if (location) document.getElementById('contactLocation').textContent = location;
}

// Render Portfolio Items
function renderPortfolio(filter = 'all') {
    const portfolioGrid = document.getElementById('portfolioGrid');
    portfolioGrid.innerHTML = '';

    const filteredItems = filter === 'all'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === filter);

    filteredItems.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', item.category);
        portfolioItem.setAttribute('data-index', index);

        portfolioItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="portfolio-overlay">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        `;

        portfolioItem.addEventListener('click', () => openLightbox(index, filteredItems));
        portfolioGrid.appendChild(portfolioItem);
    });

    // Animate items
    setTimeout(() => {
        document.querySelectorAll('.portfolio-item').forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                item.style.transition = 'all 0.5s ease';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 50);
            }, index * 50);
        });
    }, 100);
}

// Portfolio Filter
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Filter portfolio
        const filter = button.getAttribute('data-filter');
        renderPortfolio(filter);
    });
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentLightboxIndex = 0;
let currentLightboxItems = [];

function openLightbox(index, items) {
    currentLightboxIndex = index;
    currentLightboxItems = items;
    updateLightbox();
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateLightbox() {
    const item = currentLightboxItems[currentLightboxIndex];
    lightboxImg.src = item.image;
    lightboxCaption.textContent = item.title + ' - ' + item.description;
}

function nextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxItems.length;
    updateLightbox();
}

function prevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxItems.length) % currentLightboxItems.length;
    updateLightbox();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', nextImage);
lightboxPrev.addEventListener('click', prevImage);

// Close lightbox when clicking outside image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'block') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    }
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // In a real application, you would send this to a server
    console.log('Form submitted:', data);
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Set current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed nav
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Initialize portfolio on page load
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolioFromStorage();
    loadAboutContent();
    loadContactInfo();
    renderPortfolio();
});
