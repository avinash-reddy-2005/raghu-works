/* =========================================
   RAGHU WORKS — PORTFOLIO V2
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    /* ---------- ELEMENTS ---------- */

    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll("#navLinks a");

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    const footerYear = document.getElementById("year");

    /* ---------- MOBILE NAVIGATION ---------- */

    function openMenu() {
        if (!menuToggle || !navLinks) return;

        menuToggle.classList.add("is-open");
        navLinks.classList.add("is-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    }

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("is-open");
        navLinks.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.classList.contains("is-open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close the menu after choosing a destination.
        navItems.forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        // Close when clicking outside the menu.
        document.addEventListener("click", (event) => {
            const clickedMenu = navLinks.contains(event.target);
            const clickedButton = menuToggle.contains(event.target);

            if (!clickedMenu && !clickedButton) {
                closeMenu();
            }
        });

        // Close with Escape.
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // Close when resizing back to desktop.
        window.addEventListener("resize", () => {
            if (window.innerWidth > 800) {
                closeMenu();
            }
        });
    }

    /* ---------- HEADER SCROLL EFFECT ---------- */

    function updateHeader() {
        if (!header) return;

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    /* ---------- SCROLL REVEAL ---------- */

    const revealElements = document.querySelectorAll(
        ".hero-copy, .hero-art, " +
            ".stack-inner, " +
            ".section-heading, " +
            ".project-card, .work-cta, " +
            ".service-card, " +
            ".why-item, " +
            ".process-item, " +
            ".price-card, .pricing-note, " +
            ".about-title, .about-copy, " +
            ".faq-intro, .faq-item, " +
            ".contact-intro, .contact-form"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((element) => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    /* ---------- SCROLL SPY ---------- */

    const sectionIds = ["work", "services", "pricing", "about", "contact"];
    const navMap = new Map();

    navItems.forEach((link) => {
        const href = link.getAttribute("href");

        if (href && href.startsWith("#")) {
            navMap.set(href.slice(1), link);
        }
    });

    if ("IntersectionObserver" in window) {
        const spyObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    navMap.forEach((link) => link.classList.remove("is-active"));

                    const activeLink = navMap.get(entry.target.id);

                    if (activeLink) {
                        activeLink.classList.add("is-active");
                    }
                });
            },
            { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
        );

        sectionIds.forEach((id) => {
            const section = document.getElementById(id);

            if (section) {
                spyObserver.observe(section);
            }
        });
    }

    /* ---------- FAQ (ONE OPEN AT A TIME) ---------- */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        item.addEventListener("toggle", () => {
            if (!item.open) return;

            faqItems.forEach((other) => {
                if (other !== item) {
                    other.open = false;
                }
            });
        });
    });

    /* ---------- FOOTER YEAR ---------- */

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    /* ---------- CONTACT FORM ---------- */

    if (contactForm) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            // Check required fields.
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            // Silently ignore submissions from spam bots.
            const honeypot = contactForm.querySelector('[name="_gotcha"]');

            if (honeypot && honeypot.value) {
                return;
            }

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonHTML = submitButton
                ? submitButton.innerHTML
                : "";

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            if (formMessage) {
                formMessage.textContent = "";
            }

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        Accept: "application/json",
                    },
                });

                if (!response.ok) {
                    const result = await response.json().catch(() => null);
                    const errorText = result?.errors
                        ?.map((error) => error.message)
                        .join(", ");

                    throw new Error(
                        errorText ||
                            "Unable to send your enquiry. Please try again."
                    );
                }

                if (formMessage) {
                    formMessage.textContent =
                        "Thank you — your enquiry is on its way. I'll reply within one business day.";
                }

                contactForm.reset();
            } catch (error) {
                if (formMessage) {
                    formMessage.textContent =
                        error.message ||
                        "Something went wrong. Please try again.";
                }
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonHTML;
                }
            }
        });
    }
});
