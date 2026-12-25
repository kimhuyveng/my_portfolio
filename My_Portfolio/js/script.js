
document.addEventListener("DOMContentLoaded", () => {

    // ================= MOBILE NAVBAR =================

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // ================= DARK / LIGHT MODE =================

    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolio-theme-purple");

    if (savedTheme !== "light") {
        body.classList.add("dark-mode");
    }

    function updateThemeIcon() {

        if (body.classList.contains("dark-mode")) {

            themeToggle.textContent = "☀";
            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        } else {

            themeToggle.textContent = "☾";
            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

        }

    }

    updateThemeIcon();

    themeToggle.addEventListener("click", () => {

        body.classList.toggle("dark-mode");

        const currentTheme =
            body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        localStorage.setItem("portfolio-theme-purple", currentTheme);

        updateThemeIcon();

    });


    // ================= TYPING ANIMATION =================

    const typingText = document.getElementById("typing-text");

    const words = [
        "Aspiring Web Developer",
        "Programmer",
        "Technology Enthusiast"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent =
            currentWord.substring(0, charIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && charIndex === currentWord.length) {

            deleting = true;
            speed = 1500;

        } else if (deleting && charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            speed = 400;

        }

        setTimeout(typeEffect, speed);

    }

    if (typingText) {
        typeEffect();
    }


    // ================= ACTIVE NAVBAR =================

    const sections = document.querySelectorAll(
        "#home, #about, #skills, #projects, #education, #contact"
    );

    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        // The last section can be too short to reach the top
        if (window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2) {
            currentSection = "contact";
        }

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    // ================= BACK TO TOP =================

    const backToTop =
        document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ================= SCROLL REVEAL =================

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if ("IntersectionObserver" in window && !calm) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("seen");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll(
            ".highlight-item, .skill-card, .project-card, .education-card, .contact-item"
        ).forEach((el, i) => {
            el.classList.add("reveal");
            el.style.transitionDelay = (i % 4) * 80 + "ms";
            observer.observe(el);
        });
    }


    // ================= CURRENT YEAR =================

    document.getElementById("current-year").textContent =
        new Date().getFullYear();

});
