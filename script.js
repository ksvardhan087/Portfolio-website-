// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced navbar scroll effect
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    const scrolled = window.scrollY > 50;
    navbar.classList.toggle("scrolled", scrolled);

    // Add subtle parallax effect to hero background
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Intersection Observer for better performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

// Observe all sections and timeline items for animation
document.querySelectorAll('section, .timeline-item').forEach(element => {
    observer.observe(element);
});

// Animated counters for statistics
function animateCounter(element, target, duration = 2000) {
    const start = parseInt(element.textContent) || 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Trigger counter animations when stats come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('h3');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent.replace(/,/g, ''));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat, .stat-card').forEach(stat => {
    statsObserver.observe(stat);
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.animation = 'fadeIn 0.5s ease-in';
    });
});

// Add hover effects for cards
document.querySelectorAll('.research-card, .pub-card, .award-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Typing effect for hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Uncomment to add typing effect to hero title
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     setTimeout(() => typeWriter(heroTitle, originalText), 500);
// }

// Publications Expand Toggle
const viewPubsBtn = document.getElementById('view-all-pubs-btn');
if (viewPubsBtn) {
    viewPubsBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const hiddenPubs = document.querySelectorAll('.hidden-pub');
        if (hiddenPubs.length === 0) return;
        
        const isCurrentlyHidden = hiddenPubs[0].style.display === 'none';
        
        hiddenPubs.forEach(pub => {
            pub.style.display = isCurrentlyHidden ? '' : 'none';
            if (isCurrentlyHidden) {
                // Trigger intersection observer css class
                pub.classList.remove('show');
                setTimeout(() => pub.classList.add('show'), 50);
            }
        });
        
        if (isCurrentlyHidden) {
            this.innerHTML = 'Show Less <i class="fas fa-chevron-up"></i>';
        } else {
            this.innerHTML = 'View All Publications <i class="fas fa-chevron-down"></i>';
        }
    });
}