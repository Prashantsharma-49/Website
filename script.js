// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select all elements that need to fade in
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
});

// Image Modal Logic
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const closeModalBtn = document.querySelector(".close-modal");

window.openModal = function(src) {
    if (modal && modalImg) {
        modal.style.display = "block";
        modalImg.src = src;
    }
};

if (closeModalBtn) {
    closeModalBtn.onclick = function() { 
        modal.style.display = "none";
    }
}

// Close modal when clicking outside the image
window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

// Parallax background flow effect
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    // Moves the background position vertically as you scroll down
    document.body.style.setProperty('--bg-scroll', `${scrollPos * 0.8}px`);
});

// Back to Top Button Logic
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Typewriter Effect
const taglineText = "Aerospace Engineering Student | Aerodynamics, AI & CFD";
const typingElement = document.getElementById("typewriter");
let charIndex = 0;

function typeWriter() {
    if (typingElement && charIndex < taglineText.length) {
        typingElement.innerHTML += taglineText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

if (typingElement) {
    setTimeout(typeWriter, 500); // Start typing after 0.5s
}

// 3D Tilt Effect on Cards
const tiltCards = document.querySelectorAll(".glass-card");

tiltCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -5; // Max 5 deg
        const rotateY = ((x - centerX) / centerX) * 5;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        card.style.transition = 'transform 0.1s ease-out';
    });
    
    card.addEventListener("mouseleave", () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
        card.style.transition = 'transform 0.5s ease-out';
    });
});

// Mobile Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('nav-active');
        
        // Burger Animation
        hamburger.classList.toggle('toggle');
    });

    // Close menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
        });
    });
}

// Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 800); // 0.8s minimum showing time
    }
});

// Local Time Clock (Nepal Time)
function updateLocalTime() {
    const timeElement = document.getElementById('local-time');
    if (timeElement) {
        // Nepal timezone is UTC+5:45
        const options = { 
            timeZone: 'Asia/Kathmandu', 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit', 
            hour12: false 
        };
        const nepalTime = new Date().toLocaleString('en-US', options);
        timeElement.innerHTML = `${nepalTime} <small>(NPT)</small>`;
    }
}
setInterval(updateLocalTime, 1000);
updateLocalTime();

// Set form redirect URL dynamically to the current page
const nextUrlInput = document.getElementById('next-url');
if (nextUrlInput) {
    nextUrlInput.value = window.location.href;
}
