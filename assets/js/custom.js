
// Initialize Lucide icons
lucide.createIcons();

// Navbar scroll effect
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('mainNavbar');
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuToggle.addEventListener('click', function () {
    mobileMenu.classList.toggle('active');
    const icon = this.querySelector('[data-lucide]');
    if (mobileMenu.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
    } else {
        icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu-link').forEach(link => {
    link.addEventListener('click', function () {
        mobileMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('[data-lucide]');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    });
});

// Smooth scroll and active nav links
const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 72;
            const targetPosition = target.offsetTop - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Amenities Carousel
const amenitiesData = [
    {
        image: 'https://images.unsplash.com/photo-1694967456313-80d6c3acab32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        title: 'Infinity Pool',
        description: 'Temperature-controlled swimming pool with deck'
    },
    {
        image: 'https://images.unsplash.com/photo-1744551472726-24a3eb12e82a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        title: 'State-of-Art Gymnasium',
        description: 'Fully equipped fitness center with trainers'
    },
    {
        image: 'https://images.unsplash.com/photo-1622015663084-307d19eabbbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        title: 'Landscaped Gardens',
        description: 'Beautifully designed green spaces and pathways'
    },
    {
        image: 'https://images.unsplash.com/photo-1761971976592-58882ab1cacc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        title: 'Premium Clubhouse',
        description: 'Multi-purpose hall for events and gatherings'
    },
    {
        image: 'https://images.unsplash.com/photo-1711714956204-e1d84e4d8879?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        title: 'Wellness & Spa',
        description: 'Rejuvenate with spa, sauna, and steam facilities'
    },
    {
        image: 'https://images.unsplash.com/photo-1671959542348-8d346cc4d026?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        title: "Kids' Play Area",
        description: "Dedicated safe play zone for children's activities"
    }
];

let currentSlideIndex = 0;

function initCarousel() {
    const thumbnailsContainer = document.getElementById('carouselThumbnails');
    amenitiesData.forEach((amenity, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'carousel-thumbnail' + (index === 0 ? ' active' : '');
        thumbnail.onclick = () => goToSlide(index);
        thumbnail.innerHTML = `<img src="${amenity.image}" alt="${amenity.title}">`;
        thumbnailsContainer.appendChild(thumbnail);
    });
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    if (currentSlideIndex < 0) {
        currentSlideIndex = amenitiesData.length - 1;
    } else if (currentSlideIndex >= amenitiesData.length) {
        currentSlideIndex = 0;
    }
    updateCarousel();
}

function goToSlide(index) {
    currentSlideIndex = index;
    updateCarousel();
}

function updateCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const thumbnails = document.querySelectorAll('.carousel-thumbnail');

    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlideIndex);
    });

    thumbnails.forEach((thumbnail, index) => {
        thumbnail.classList.toggle('active', index === currentSlideIndex);
    });

    document.getElementById('currentSlide').textContent = currentSlideIndex + 1;
}

// Initialize carousel on load
initCarousel();

// Modal functions
function openModal() {
    document.getElementById('leadFormModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('leadFormModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on background click
document.getElementById('leadFormModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeModal();
    }
});

// Contact form submission
// function handleContactSubmit(e) {
//     e.preventDefault();
//     document.getElementById('contactFormContainer').classList.add('hidden');
//     document.getElementById('contactSuccessMessage').classList.remove('hidden');

//     setTimeout(() => {
//         document.getElementById('contactFormContainer').classList.remove('hidden');
//         document.getElementById('contactSuccessMessage').classList.add('hidden');
//         document.getElementById('contactForm').reset();
//     }, 3000);
// }

// Modal form submission
function handleModalSubmit(e) {
    e.preventDefault();
    document.getElementById('modalFormContainer').classList.add('hidden');
    document.getElementById('modalSuccessMessage').classList.remove('hidden');

    setTimeout(() => {
        closeModal();
        document.getElementById('modalFormContainer').classList.remove('hidden');
        document.getElementById('modalSuccessMessage').classList.add('hidden');
        document.querySelector('.modal-form').reset();
    }, 3000);
}

// WhatsApp Modal functions
function openWhatsAppModal() {
    document.getElementById('whatsappFormModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        lucide.createIcons();
    }, 50);
}

function closeWhatsAppModal() {
    document.getElementById('whatsappFormModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Close WhatsApp modal on background click
document.getElementById('whatsappFormModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeWhatsAppModal();
    }
});

// WhatsApp form submission
function handleWhatsAppSubmit(e) {
    e.preventDefault();
    document.getElementById('whatsappFormContainer').classList.add('hidden');
    document.getElementById('whatsappSuccessMessage').classList.remove('hidden');

    setTimeout(() => {
        closeWhatsAppModal();
        document.getElementById('whatsappFormContainer').classList.remove('hidden');
        document.getElementById('whatsappSuccessMessage').classList.add('hidden');
        document.getElementById('whatsapp-name').value = '';
        document.getElementById('whatsapp-mobile').value = '';
        document.getElementById('whatsapp-email').value = '';
    }, 2000);
}

// Re-initialize icons after dynamic content
setTimeout(() => {
    lucide.createIcons();
}, 100);
