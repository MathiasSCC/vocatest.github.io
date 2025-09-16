// Toggle the mobile menu visibility
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');
    const logo = document.querySelector('.logo-img');

    // Toggle active state
    mobileMenu.classList.toggle('active');
    hamburger.classList.toggle('active');

    const isExpanded = mobileMenu.classList.contains('active');

    // Update ARIA attributes for accessibility
    hamburger.setAttribute('aria-expanded', isExpanded);
    mobileMenu.setAttribute('aria-hidden', !isExpanded);

    // Lock/unlock page scroll
    document.body.style.overflow = isExpanded ? 'hidden' : 'auto';

    // Toggle logo visibility if it exists
    if (logo) {
        logo.classList.toggle('logo-hidden', isExpanded);
    }
}

// Close the mobile menu
function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');

    // Remove active state
    mobileMenu.classList.remove('active');
    hamburger.classList.remove('active');

    // Restore scroll
    document.body.style.overflow = 'auto';

    // Reset ARIA attributes
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
}

// Automatically close menu on screen resize (desktop breakpoint)
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
});

// Close menu with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeMobileMenu();
    }
});
