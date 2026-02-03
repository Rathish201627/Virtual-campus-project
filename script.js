// ===================================
// NAVIGATION FUNCTIONALITY
// ===================================
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===================================
// CAMPUS TOUR MODAL
// ===================================
const modal = document.getElementById('locationModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

// Location data
const locations = {
    entrance: {
        title: 'Main Entrance - KGiSL',
        description: 'Welcome to KGiSL Institute of Technology. Our majestic entrance stands as a gateway to innovation and excellence in engineering and technology.',
        image: 'entrance.jpg'
    },
    library: {
        title: 'Campus Overview',
        description: 'A panoramic view of our expansive KGiSL campus, featuring state-of-the-art infrastructure designed to foster "Co-Kreating Geniuses".',
        image: 'hero.jpg'
    },
    laboratory: {
        title: 'Academic Block',
        description: 'The heart of our academic activities, housing well-equipped classrooms and advanced labs where students transform theory into practice.',
        image: 'about.jpg'
    },
    playground: {
        title: 'Student Life',
        description: 'Our vibrant student community at KGiSL, where collective learning and collaboration define the daily campus experience.',
        image: 'students.png'
    },
    hostel: {
        title: 'KGiSL Hostel',
        description: 'A comfortable and safe "home away from home" for our students. Our hostel facilities provide a conducive environment for both study and relaxation, featuring spacious rooms and modern amenities.',
        image: 'hostel.jpg'
    }
};

// Tour card click handlers
const tourCards = document.querySelectorAll('.tour-card');

tourCards.forEach(card => {
    card.addEventListener('click', () => {
        const location = card.getAttribute('data-location');
        openModal(location);
    });
});

function openModal(location) {
    const data = locations[location];
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    // Set the image (will be generated)
    modalImage.src = `images/${data.image}`;
    modalImage.alt = data.title;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===================================
// GALLERY GENERATION
// ===================================
const galleryGrid = document.getElementById('galleryGrid');

const galleryItems = [
    { title: 'KGiSL Main Building', image: 'hero.jpg' },
    { title: 'Main Entrance', image: 'entrance.jpg' },
    { title: 'Academic Block', image: 'about.jpg' },
    { title: 'Students at KGiSL', image: 'students.png' },
    { title: 'KGiSL Hostel Block', image: 'hostel.jpg' },
    { title: 'Campus View', image: 'hero.jpg' },
    { title: 'High-Tech Hostel', image: 'hostel.jpg' }
];

function generateGallery() {
    galleryItems.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="images/${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <div class="gallery-title">${item.title}</div>
            </div>
        `;
        galleryGrid.appendChild(galleryItem);
    });
}

generateGallery();

// ===================================
// CONTACT FORM
// ===================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    // Simulate form submission
    console.log('Form submitted:', formData);

    // Hide form and show success message
    contactForm.style.display = 'none';
    formSuccess.classList.add('active');

    // Reset form after 3 seconds
    setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        formSuccess.classList.remove('active');
    }, 3000);
});

// ===================================
// SMOOTH SCROLL ENHANCEMENT
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.tour-card, .mv-card, .stat-card, .gallery-item, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// INITIALIZE ON PAGE LOAD
// ===================================
window.addEventListener('load', () => {
    // Add loaded class to body for any CSS transitions
    document.body.classList.add('loaded');

    // Highlight current navigation on load
    highlightNavigation();
});

// ===================================
// HANDLE IMAGE ERRORS
// ===================================
// Create placeholder images if actual images are not available
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        img.addEventListener('error', function () {
            // Create a placeholder with gradient
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 1.5rem;
                font-weight: 600;
            `;
            placeholder.textContent = this.alt || 'Campus Image';

            // Replace image with placeholder
            this.parentNode.replaceChild(placeholder, this);
        });
    });
});
