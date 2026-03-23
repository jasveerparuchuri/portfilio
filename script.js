document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link, .nav-btn');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // 2. Navbar Styling on Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animation
    const sections = document.querySelectorAll('.section-hidden');
    
    const revealSection = (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('section-visible');
            // Stop observing once animated
            observer.unobserve(entry.target);
        });
    };

    const sectionObserver = new IntersectionObserver(revealSection, {
        root: null,
        threshold: 0.15,
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 4. Update Active Link on Scroll
    const navItems = document.querySelectorAll('.nav-link');
    const sectionsToTrack = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sectionsToTrack.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // 5. Typing Animation for Contact Note
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const text = typingElement.getAttribute('data-text');
        let index = 0;
        
        function typeAnimation() {
            if (index < text.length) {
                typingElement.textContent += text.charAt(index);
                index++;
                setTimeout(typeAnimation, 50); // typing speed
            }
        }
        
        const footerObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setTimeout(typeAnimation, 300); // initial delay before typing
                footerObserver.disconnect();
            }
        }, { threshold: 0.5 });
        
        const footerSection = document.querySelector('.footer');
        if(footerSection) footerObserver.observe(footerSection);
    }

    // 6. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        htmlElement.setAttribute('data-theme', 'light');
        if(themeIcon) themeIcon.className = 'fa-solid fa-moon';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            if (currentTheme === 'light') {
                htmlElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                themeIcon.className = 'fa-solid fa-sun';
            } else {
                htmlElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeIcon.className = 'fa-solid fa-moon';
            }
        });
    }

    // 7. Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formMsg = document.getElementById('form-msg');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin" style="margin-left: 5px;"></i>';
            btn.disabled = true;
            
            // Simulate network request
            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
                formMsg.textContent = "Thank you! Your message has been sent successfully.";
                formMsg.style.display = 'block';
                formMsg.style.color = 'var(--primary)';
                formMsg.style.background = 'rgba(37, 99, 235, 0.1)';
                formMsg.style.padding = '10px';
                formMsg.style.borderRadius = '8px';
                formMsg.style.fontWeight = 'bold';
                
                setTimeout(() => {
                    formMsg.style.display = 'none';
                }, 5000);
            }, 1000);
        });
    }

    // 8. Hero Role Typing Animation
    const heroTypingElement = document.querySelector('.hero-typing-text');
    if (heroTypingElement) {
        const roles = ['Software Engineer', 'Java Developer', 'Backend Specialist'];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function typeHeroRole() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                heroTypingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                heroTypingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typingSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && charIndex === currentRole.length) {
                typingSpeed = 2000; // Pause at the end of the word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500; // Pause before typing next word
            }
            
            setTimeout(typeHeroRole, typingSpeed);
        }
        
        setTimeout(typeHeroRole, 1000); // Initial delay
    }
});
