// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = mobileNav.contains(event.target);
        const isClickOnButton = mobileMenuBtn.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnButton && mobileNav.classList.contains('active')) {
            mobileMenuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
        }
    });

    // Gallery Tab Functionality
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        const tab = item.querySelector('.gallery-tab');
        
        tab.addEventListener('click', function() {
            // Remove active class from all items
            galleryItems.forEach(i => i.classList.remove('active'));

            // Add active class to clicked item
            item.classList.add('active');
        });
    });

    // Gallery Arrow Functionality (for mobile slideshow)
    const galleryArrows = document.querySelectorAll('.gallery-arrow');

    galleryArrows.forEach(arrow => {
        arrow.addEventListener('click', function() {
            const panel = this.closest('.gallery-panel');
            const placeholders = panel.querySelectorAll('.gallery-placeholder');
            
            // Find current active slide
            let currentIndex = 0;
            placeholders.forEach((placeholder, index) => {
                if (placeholder.classList.contains('active-slide')) {
                    currentIndex = index;
                    placeholder.classList.remove('active-slide');
                }
            });

            // Move to next slide (loop back to first if at end)
            let nextIndex = (currentIndex + 1) % placeholders.length;
            placeholders[nextIndex].classList.add('active-slide');
        });
    });

    // Initialize first slide as active for each panel
    galleryItems.forEach(item => {
        const firstPlaceholder = item.querySelector('.gallery-placeholder');
        if (firstPlaceholder) {
            firstPlaceholder.classList.add('active-slide');
        }
    });
});


