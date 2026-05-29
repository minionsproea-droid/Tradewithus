// Smooth scrolling
function scrollTo(id) {
    const element = document.getElementById(id);
    element.scrollIntoView({ behavior: 'smooth' });
}

// Navigation scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 157, 255, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 157, 255, 0.1)';
    }
});

// Contact form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
});

// Pricing button interactions
document.addEventListener('DOMContentLoaded', function() {
    const pricingButtons = document.querySelectorAll('.price-card .btn-primary');
    pricingButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Plan selection initiated. Redirecting to payment...');
        });
    });
});
