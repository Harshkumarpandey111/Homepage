document.addEventListener('DOMContentLoaded', () => {

    // 1. Initial Hero Fade-In (Showcases Transitions)
    const hero = document.getElementById('hero');
    if (hero) {
        // Use a timeout to ensure CSS is loaded and transition can be seen
        setTimeout(() => {
            hero.style.opacity = '1';
            hero.style.transform = 'translateY(0)';
        }, 50);
    }

    // 2. Footer Year Update
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 3. Smooth Scrolling for Navigation
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 4. CTA Button Scroll
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            document.querySelector('#skills').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // 5. Accordion (Expandable/Collapsible Panels) Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Close all other active items
            document.querySelectorAll('.accordion-item.active').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle the current item
            item.classList.toggle('active');
        });
    });

    // 6. Form Validation & Submission (Logic Demonstration)
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple validation check
            const emailInput = contactForm.querySelector('input[type="email"]');
            if (!emailInput.value.includes('@') || emailInput.value.length < 5) {
                formMessage.textContent = '❌ Please enter a valid email address.';
                formMessage.style.color = 'red';
                return;
            }

            // Simulate successful submission (as we don't have a backend)
            formMessage.textContent = '✅ Message sent successfully! I will respond soon.';
            formMessage.style.color = 'green';
            formMessage.classList.remove('hidden-message');

            contactForm.reset();
            
            // Hide the message after a few seconds
            setTimeout(() => {
                formMessage.textContent = '';
            }, 5000);
        });
    }

    // 7. Animated Progress Bars (Showcases JS driving CSS transitions)
    const htmlCssBar = document.querySelector('.htmlcss-fill');
    const jsTsBar = document.querySelector('.jsts-fill');
    const angularIonicBar = document.querySelector('.angularionic-fill');

    // Wait a moment after load before setting the final width to start the CSS transition
    setTimeout(() => {
        if(htmlCssBar) htmlCssBar.style.width = '95%';
        if(jsTsBar) jsTsBar.style.width = '85%';
        if(angularIonicBar) angularIonicBar.style.width = '75%';
    }, 500); 

    // 8. Marquee (Scrolling Text) Animation
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        // Duplicate content for a seamless loop
        marqueeContent.innerHTML += marqueeContent.innerHTML; 

        let scrollPos = 0;
        const scrollSpeed = 0.5; // pixels per frame

        function animateMarquee() {
            scrollPos -= scrollSpeed;

            // Reset position when the first copy scrolls off-screen
            if (scrollPos <= -marqueeContent.scrollWidth / 2) {
                scrollPos = 0;
            }
            
            // Use transform for smooth, hardware-accelerated movement
            marqueeContent.style.transform = `translateX(${scrollPos}px)`;

            // Loop the animation using the efficient requestAnimationFrame
            requestAnimationFrame(animateMarquee);
        }

        animateMarquee();
    }
});