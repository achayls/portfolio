document.addEventListener("DOMContentLoaded", () => {

    /* ================= MOBILE NAV TOGGLE ================= */
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Close the mobile menu when a link is tapped
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    /* ================= BROKEN PROJECT IMAGE FALLBACK ================= */
    document.querySelectorAll(".project-card img").forEach((img) => {
        img.addEventListener("error", () => {
            img.style.display = "none";
            img.closest(".project-card").classList.add("no-image");
        });
    });

    /* ================= FADE-IN ON SCROLL ================= */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".fade-in").forEach((section) => {
        observer.observe(section);
    });

    /* ================= ACTIVE NAVBAR LINK ================= */
    const sections = document.querySelectorAll("section");
    const navAnchors = document.querySelectorAll(".nav-links a");

    const setActiveLink = () => {
        let current = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.id;
            }
        });

        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) {
            current = "contact";
        }

        navAnchors.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
    };

    /* ================= BACK TO TOP ================= */
    const backToTop = document.getElementById("backToTop");

    const toggleBackToTop = () => {
        backToTop.classList.toggle("show", window.scrollY > 300);
    };

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
        setActiveLink();
        toggleBackToTop();
    });

    /* ================= LOADER ================= */
    window.addEventListener("load", () => {
        const loader = document.getElementById("loader");
        setTimeout(() => {
            loader.classList.add("hide");
        }, 700);
    });
});


