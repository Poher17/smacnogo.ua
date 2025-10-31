(function() {
    const header = document.querySelector(".site-header");
    const nav = document.querySelector(".nav");
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    // Year
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile nav toggle
    if (navToggle && nav && navMenu) {
        navToggle.addEventListener("click", () => {
            const expanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!expanded));
            nav.classList.toggle("open");
        });

        // Close on outside click
        document.addEventListener("click", (e) => {
            if (!nav.contains(e.target) && e.target !== navToggle) {
                nav.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Smooth scroll for in-page links
    document.addEventListener("click", (e) => {
        const target = e.target;
        if (target instanceof HTMLAnchorElement) {
            const href = target.getAttribute("href");
            if (href && href.startsWith("#")) {
                const el = document.querySelector(href);
                if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }
        }
    });

    // Elevate header on scroll
    const onScroll = () => {
        if (!header) return;
        header.style.boxShadow =
            window.scrollY > 6 ?
            "0 10px 30px rgba(0,0,0,0.45)" :
            "0 1px 0 rgba(255,255,255,0.02)";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Reveal on scroll
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (revealEls.length) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 }
        );
        revealEls.forEach(el => observer.observe(el));
    }

    // Menu add buttons demo
    document.querySelectorAll("[data-add]").forEach((btn) => {
        btn.addEventListener("click", () => {
            btn.classList.add("added");
            btn.textContent = "Добавлено";
            setTimeout(() => {
                btn.classList.remove("added");
                btn.textContent = "Добавить";
            }, 1200);
        });
    });

    // Gallery slider functionality for mobile
    const initGallery = (wrapper) => {
        const slider = wrapper.querySelector(".gallery-slider");
        const prevBtn = wrapper.querySelector(".gallery-nav-prev");
        const nextBtn = wrapper.querySelector(".gallery-nav-next");
        
        if (!slider || !prevBtn || !nextBtn) return;
        
        const cards = slider.querySelectorAll(".card");
        if (!cards.length) return;
        
        const cardWidth = cards[0].offsetWidth + 16; // card width + gap
        
        const updateButtons = () => {
            const scrollLeft = slider.scrollLeft;
            const scrollWidth = slider.scrollWidth;
            const clientWidth = slider.clientWidth;
            
            prevBtn.disabled = scrollLeft === 0;
            nextBtn.disabled = scrollLeft + clientWidth >= scrollWidth - 1;
        };
        
        prevBtn.addEventListener("click", () => {
            slider.scrollBy({ left: -cardWidth, behavior: "smooth" });
        });
        
        nextBtn.addEventListener("click", () => {
            slider.scrollBy({ left: cardWidth, behavior: "smooth" });
        });
        
        slider.addEventListener("scroll", updateButtons);
        updateButtons();
    };
    
    // Initialize all galleries
    document.querySelectorAll(".menu-category-wrapper").forEach(wrapper => {
        initGallery(wrapper);
    });
})();