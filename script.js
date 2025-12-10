// Initialization for external libraries and custom scripts

document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize AOS (Animate On Scroll)
    // This handles requirement #11: each section should animate differently on scroll.
    AOS.init({
        duration: 1200, // global duration for animations
        once: true,     // whether animation should happen only once - true for portfolios
        offset: 50,     // offset (in px) from the original trigger point
    });

    // 2. Initialize Typed.js for the Hero Section
    // This enhances the 'coder' vibe.
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                "Software Engineer.", 
                "Full Stack Developer.", 
                "Learning Enthusiast.", 
                "Problem Solver."
            ],
            typeSpeed: 50,
            backSpeed: 25,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // 3. Theme Toggle Functionality (Dark Mode / Light Mode)
    // This handles requirement #9.
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check localStorage for preferred theme, default to 'dark'
    const storedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-bs-theme', storedTheme);
    updateThemeIcon(storedTheme);

    themeToggle.addEventListener('click', () => {
        let currentTheme = htmlElement.getAttribute('data-bs-theme');
        let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }

    // 4. Update Footer Year
    document.getElementById('currentYear').textContent = new Date().getFullYear();

});