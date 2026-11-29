
// =====================================
// AY SAHABEE PROVISION & COSMETICS STORE
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // =====================================
    // MOBILE NAVIGATION MENU
    // =====================================

    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        const menuIcon = menuBtn.querySelector("i");

        function setMenuState(isOpen) {

            navbar.classList.toggle("active", isOpen);

            menuBtn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            if (menuIcon) {

                menuIcon.classList.toggle("fa-bars", !isOpen);
                menuIcon.classList.toggle("fa-xmark", isOpen);

            }

        }

        // Open and close mobile menu

        menuBtn.addEventListener("click", () => {

            const isOpen = navbar.classList.contains("active");

            setMenuState(!isOpen);

        });

        // Close menu after clicking a navigation link

        navbar.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                setMenuState(false);

            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", event => {

            if (
                !navbar.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {

                setMenuState(false);

            }

        });

        // Close menu using Escape key

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navbar.classList.contains("active")
            ) {

                setMenuState(false);
                menuBtn.focus();

            }

        });

        // Reset menu when switching to desktop

        window.addEventListener("resize", () => {

            if (window.innerWidth > 1000) {

                setMenuState(false);

            }

        });

    }


    // =====================================
    // PRODUCT CATEGORY FILTER
    // =====================================

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const productCards =
        document.querySelectorAll(".product-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            if (!selectedCategory) return;

            // Remove active state from all buttons

            filterButtons.forEach(btn => {

                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");

            });

            // Activate selected button

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Filter product cards

            productCards.forEach(card => {

                const productCategory = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    selectedCategory === productCategory;

                card.classList.toggle("hide", !shouldShow);

            });

        });

    });


    // =====================================
    // IMAGE FALLBACK FUNCTION
    // =====================================

    function configureImageFallback(selector, fallbackText) {

        document.querySelectorAll(selector).forEach(img => {

            function showFallback() {

                img.removeEventListener("error", showFallback);

                const fallbackSVG = `
                    <svg xmlns="http://www.w3.org/2000/svg"
                        width="600" height="400"
                        viewBox="0 0 600 400">

                        <rect width="600"
                            height="400"
                            fill="#eaf2ee"/>

                        <rect x="245"
                            y="110"
                            width="110"
                            height="80"
                            rx="8"
                            fill="none"
                            stroke="#123c32"
                            stroke-width="4"/>

                        <circle cx="275"
                            cy="135"
                            r="9"
                            fill="#d4af37"/>

                        <path d="M250 180 L280 150 L305 170 L325 145 L350 180"
                            fill="none"
                            stroke="#123c32"
                            stroke-width="4"/>

                        <text x="300"
                            y="235"
                            text-anchor="middle"
                            font-family="Arial"
                            font-size="24"
                            fill="#123c32">

                            ${fallbackText}

                        </text>

                        <text x="300"
                            y="270"
                            text-anchor="middle"
                            font-family="Arial"
                            font-size="15"
                            fill="#666666">

                            AY SAHABEE STORE

                        </text>

                    </svg>
                `;

                img.src =
                    "data:image/svg+xml;charset=UTF-8," +
                    encodeURIComponent(fallbackSVG);

            }

            img.addEventListener("error", showFallback);

            // Handle images that have already failed

            if (img.complete && img.naturalWidth === 0) {

                showFallback();

            }

        });

    }

    // Product images

    configureImageFallback(
        ".product-image img",
        "Product Image"
    );

    // Staff images

    configureImageFallback(
        ".staff-image img",
        "Staff Profile"
    );

    // About Us store image

    configureImageFallback(
        ".about-image img",
        "Our Store"
    );


    // =====================================
    // BUSINESS WHATSAPP CONFIGURATION
    // =====================================

    // Replace with your actual business number.
    // Do not include +, spaces or hyphens.

    const businessWhatsApp = "234XXXXXXXXXX";

    const businessName =
        "AY SAHABEE Provision & Cosmetics Store";


    // =====================================
    // OPEN WHATSAPP FUNCTION
    // =====================================

    function openWhatsApp(message) {

        const whatsappNumber =
            businessWhatsApp.trim();

        // Validate international phone number

        if (!/^[1-9]\d{7,14}$/.test(whatsappNumber)) {

            alert(
                "The business WhatsApp number has not been configured."
            );

            return;

        }

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp in a new tab

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    }


    // =====================================
    // WHATSAPP CHAT BUTTONS
    // =====================================

    const whatsappButtons =
        document.querySelectorAll(".whatsapp-link");

    whatsappButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            const message =
                `Hello ${businessName}. ` +
                "I would like to make an enquiry.";

            openWhatsApp(message);

        });

    });


    // =====================================
    // CONTACT FORM SUBMISSION
    // =====================================

    const contactForm =
        document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            // Select form fields

            const nameInput =
                document.getElementById("full-name");

            const phoneInput =
                document.getElementById("phone-number");

            const subjectInput =
                document.getElementById("subject");

            const messageInput =
                document.getElementById("message");

            // Check that all form fields exist

            if (
                !nameInput ||
                !phoneInput ||
                !subjectInput ||
                !messageInput
            ) {

                console.error("Contact form fields are missing.");

                return;

            }

            // Get customer information

            const fullName = nameInput.value.trim();

            const phoneNumber = phoneInput.value.trim();

            const subject = subjectInput.value.trim();

            const message = messageInput.value.trim();


            // =====================================
            // VALIDATE CUSTOMER INFORMATION
            // =====================================

            if (!fullName || !phoneNumber || !subject || !message) {

                alert("Please complete all the fields.");

                return;

            }

            if (fullName.length < 2) {

                alert("Please enter your full name.");

                nameInput.focus();

                return;

            }

            // Remove spaces, brackets and hyphens

            const cleanPhone =
                phoneNumber.replace(/[\s()-]/g, "");

            // Validate customer phone number

            if (!/^\+?\d{7,15}$/.test(cleanPhone)) {

                alert("Please enter a valid phone number.");

                phoneInput.focus();

                return;

            }


            // =====================================
            // PREPARE WHATSAPP MESSAGE
            // =====================================

            const whatsappMessage =
                `Hello ${businessName}.\n\n` +
                `*CUSTOMER ENQUIRY*\n\n` +
                `*Full Name:* ${fullName}\n` +
                `*Phone Number:* ${phoneNumber}\n` +
                `*Subject:* ${subject}\n\n` +
                `*Message:*\n${message}\n\n` +
                `Thank you.`;

            // Open WhatsApp with prepared message

            openWhatsApp(whatsappMessage);

        });

    }


    // =====================================
    // AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const currentYear =
        document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    // =====================================
    // BACK TO TOP BUTTON
    // =====================================

    const backToTop =
        document.getElementById("back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );

        }

        // Show or hide button during scrolling

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

        // Scroll to the top

        backToTop.addEventListener("click", () => {

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({

                top: 0,

                behavior: reducedMotion ? "auto" : "smooth"

            });

        });

    }


    // =====================================
    // WEBSITE INITIALIZATION
    // =====================================

    console.log(
        "AY SAHABEE Provision & Cosmetics Store initialized successfully."
    );

});
