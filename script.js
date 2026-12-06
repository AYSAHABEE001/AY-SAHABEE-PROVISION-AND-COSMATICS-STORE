
/* ==========================================
   AY SAHABEE PROVISION & COSMETICS STORE
   COMPLETE JAVASCRIPT - PHASE 1 TO 15
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /* ==========================================
       1. BUSINESS CONFIGURATION
       ========================================== */

    const businessName =
        "AY SAHABEE Provision & Cosmetics Store";

    const businessWhatsApp = "2348108056999";

    const secondaryWhatsApp = "2349065602316";

    const businessNumbers = [
        businessWhatsApp,
        secondaryWhatsApp
    ];

    const openingHour = 7;

    const closingHour = 22;

    const businessTimezone = "Africa/Lagos";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ==========================================
       2. MOBILE NAVIGATION MENU
       ========================================== */

    const menuBtn = document.getElementById("menu-btn");

    const navbar = document.getElementById("navbar");

    const navLinks = document.querySelectorAll(".navbar a");

    function closeMenu() {

        if (!navbar || !menuBtn) return;

        navbar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        const icon = menuBtn.querySelector("i");

        if (icon) {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    }

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", function () {

            const isOpen = navbar.classList.toggle("active");

            menuBtn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.toggle("fa-bars", !isOpen);

                icon.classList.toggle("fa-xmark", isOpen);

            }

        });


        // Close menu when a navigation link is clicked

        navLinks.forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {

                closeMenu();

            }

        });


        // Close menu when Escape is pressed

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMenu();

            }

        });


        // Close mobile menu on desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 1000) {

                closeMenu();

            }

        });

    }


    /* ==========================================
       3. ACTIVE NAVIGATION LINK
       ========================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    function updateActiveNavigation() {

        const scrollPosition = window.scrollY + 150;

        let currentSection = "home";

        sections.forEach(function (section) {

            if (section.offsetTop <= scrollPosition) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(function (link) {

            const isActive =
                link.getAttribute("href") ===
                "#" + currentSection;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    /* ==========================================
       4. PHASE 7: HOMEPAGE IMAGE SLIDER
       ========================================== */

    const slides = document.querySelectorAll(".hero-slide");

    const sliderDots = document.querySelectorAll(".slider-dot");

    const prevBtn = document.getElementById("slider-prev");

    const nextBtn = document.getElementById("slider-next");

    const sliderToggle =
        document.getElementById("slider-toggle");

    let currentSlide = 0;

    let slideInterval = null;

    const slideDuration = 5000;

    let isPaused = reducedMotion.matches;


    // Display selected slide

    function showSlide(index) {

        if (slides.length === 0) return;

        currentSlide =
            (index + slides.length) % slides.length;

        slides.forEach(function (slide, slideIndex) {

            slide.classList.toggle(
                "active",
                slideIndex === currentSlide
            );

        });

        sliderDots.forEach(function (dot, dotIndex) {

            const isActive = dotIndex === currentSlide;

            dot.classList.toggle("active", isActive);

            dot.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }


    // Display next slide

    function nextSlide() {

        showSlide(currentSlide + 1);

    }


    // Display previous slide

    function previousSlide() {

        showSlide(currentSlide - 1);

    }


    // Stop automatic slideshow

    function stopSlider() {

        if (slideInterval !== null) {

            clearInterval(slideInterval);

            slideInterval = null;

        }

    }


    // Start automatic slideshow

    function startSlider() {

        stopSlider();

        if (
            !isPaused &&
            !document.hidden &&
            slides.length > 1
        ) {

            slideInterval = setInterval(
                nextSlide,
                slideDuration
            );

        }

    }


    // Previous button

    if (prevBtn) {

        prevBtn.addEventListener("click", function () {

            previousSlide();

            startSlider();

        });

    }


    // Next button

    if (nextBtn) {

        nextBtn.addEventListener("click", function () {

            nextSlide();

            startSlider();

        });

    }


    // Slider navigation dots

    sliderDots.forEach(function (dot) {

        dot.addEventListener("click", function () {

            const index = Number(dot.dataset.slide);

            if (
                Number.isInteger(index) &&
                index >= 0 &&
                index < slides.length
            ) {

                showSlide(index);

                startSlider();

            }

        });

    });


    // Update play and pause icon

    function updateSliderToggle() {

        if (!sliderToggle) return;

        const icon = sliderToggle.querySelector("i");

        if (icon) {

            icon.classList.toggle("fa-play", isPaused);

            icon.classList.toggle("fa-pause", !isPaused);

        }

        sliderToggle.setAttribute(
            "aria-label",
            isPaused
                ? "Play slideshow"
                : "Pause slideshow"
        );

    }


    // Play and pause button

    if (sliderToggle) {

        sliderToggle.addEventListener("click", function () {

            isPaused = !isPaused;

            updateSliderToggle();

            startSlider();

        });

    }


    // Pause slideshow when browser tab is hidden

    document.addEventListener(
        "visibilitychange",
        function () {

            if (document.hidden) {

                stopSlider();

            } else {

                startSlider();

            }

        }
    );


    // Respect changes to reduced motion preference

    reducedMotion.addEventListener("change", function (event) {

        if (event.matches) {

            isPaused = true;

            stopSlider();

            updateSliderToggle();

        }

    });


    // Initialize slideshow

    showSlide(0);

    updateSliderToggle();

    startSlider();


    /* ==========================================
       5. PHASE 8: ANIMATED BUSINESS STATISTICS
       ========================================== */

    const counters = document.querySelectorAll(".counter");

    function animateCounter(counter) {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target) || target < 0) {

            return;

        }

        if (reducedMotion.matches) {

            counter.textContent = target;

            return;

        }

        const duration = 1500;

        let startTime = null;

        function updateCounter(timestamp) {

            if (startTime === null) {

                startTime = timestamp;

            }

            const elapsed = timestamp - startTime;

            const progress = Math.min(
                elapsed / duration,
                1
            );

            const value = Math.floor(progress * target);

            counter.textContent = value;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent = target;

            }

        }

        requestAnimationFrame(updateCounter);

    }


    // Animate counters when visible on screen

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const counterObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.3
            }

        );

        counters.forEach(function (counter) {

            counterObserver.observe(counter);

        });

    } else {

        counters.forEach(function (counter) {

            const target = Number(counter.dataset.target);

            if (Number.isFinite(target)) {

                counter.textContent = target;

            }

        });

    }


    /* ==========================================
       6. PHASE 12: PRODUCT SEARCH AND FILTERING
       ========================================== */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const productCards =
        document.querySelectorAll(".product-card");

    const productSearch =
        document.getElementById("product-search");

    const noProducts =
        document.getElementById("no-products");

    const clearSearch =
        document.getElementById("clear-search");

    let selectedCategory = "all";


    // Filter products by category and search text

    function filterProducts() {

        const searchValue = productSearch
            ? productSearch.value.trim().toLowerCase()
            : "";

        let visibleProducts = 0;

        productCards.forEach(function (card) {

            const category = card.dataset.category || "";

            const productText =
                card.textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesSearch =
                productText.includes(searchValue);

            const shouldDisplay =
                matchesCategory && matchesSearch;

            card.classList.toggle(
                "hide",
                !shouldDisplay
            );

            if (shouldDisplay) {

                visibleProducts++;

            }

        });


        // Display message when no product is found

        if (noProducts) {

            noProducts.hidden = visibleProducts !== 0;

        }

    }


    // Update active category button

    function updateFilterButtons() {

        filterButtons.forEach(function (button) {

            const isActive =
                button.dataset.filter === selectedCategory;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }


    // Category filtering

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectedCategory = button.dataset.filter;

            updateFilterButtons();

            filterProducts();

        });

    });


    // Search products while typing

    if (productSearch) {

        productSearch.addEventListener(
            "input",
            filterProducts
        );

    }


    // Clear search and reset category

    if (clearSearch) {

        clearSearch.addEventListener("click", function () {

            if (productSearch) {

                productSearch.value = "";

            }

            selectedCategory = "all";

            updateFilterButtons();

            filterProducts();

            if (productSearch) {

                productSearch.focus();

            }

        });

    }


    // Initialize product filtering

    updateFilterButtons();

    filterProducts();


    /* ==========================================
       7. PHASE 9: STORE GALLERY IMAGE PREVIEW
       ========================================== */

    const galleryItems =
        document.querySelectorAll(".gallery-item");

    const galleryModal =
        document.getElementById("gallery-modal");

    const galleryPreview =
        document.getElementById("gallery-preview");

    const galleryCaption =
        document.getElementById("gallery-caption");

    const galleryClose =
        document.getElementById("gallery-close");

    let previousGalleryFocus = null;

    let previousBodyOverflow = "";


    // Open gallery image

    galleryItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const image = item.querySelector("img");

            if (
                !image ||
                !galleryModal ||
                !galleryPreview
            ) {

                return;

            }

            const imageSource =
                image.currentSrc || image.src;

            if (
                typeof galleryModal.showModal !== "function"
            ) {

                window.open(
                    imageSource,
                    "_blank",
                    "noopener,noreferrer"
                );

                return;

            }

            if (galleryModal.open) return;

            previousGalleryFocus = document.activeElement;

            galleryPreview.src = imageSource;

            galleryPreview.alt = image.alt;

            if (galleryCaption) {

                galleryCaption.textContent = image.alt;

            }

            galleryModal.showModal();

            previousBodyOverflow =
                document.body.style.overflow;

            document.body.style.overflow = "hidden";

            if (galleryClose) {

                galleryClose.focus();

            }

        });

    });


    // Close gallery preview

    function closeGallery() {

        if (galleryModal && galleryModal.open) {

            galleryModal.close();

        }

    }


    // Gallery close button

    if (galleryClose) {

        galleryClose.addEventListener(
            "click",
            closeGallery
        );

    }


    // Close gallery when clicking outside

    if (galleryModal) {

        galleryModal.addEventListener(
            "click",
            function (event) {

                if (event.target !== galleryModal) return;

                const rect =
                    galleryModal.getBoundingClientRect();

                const clickedOutside =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;

                if (clickedOutside) {

                    closeGallery();

                }

            }
        );


        // Restore page scrolling and keyboard focus

        galleryModal.addEventListener(
            "close",
            function () {

                document.body.style.overflow =
                    previousBodyOverflow;

                if (previousGalleryFocus) {

                    previousGalleryFocus.focus();

                }

            }
        );

    }


    /* ==========================================
       8. WHATSAPP CONFIGURATION
       ========================================== */

    function openWhatsApp(
        message,
        phone = businessWhatsApp
    ) {

        const cleanPhone = String(phone).replace(/\D/g, "");

        if (!businessNumbers.includes(cleanPhone)) {

            alert("Invalid business WhatsApp number.");

            return;

        }

        const whatsappURL =
            "https://wa.me/" +
            cleanPhone +
            "?text=" +
            encodeURIComponent(message);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    }


    // All WhatsApp buttons

    const whatsappLinks =
        document.querySelectorAll(".whatsapp-link");

    whatsappLinks.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const phone =
                button.dataset.phone || businessWhatsApp;

            const message =
                "Hello " + businessName + ".\n\n" +
                "I would like to make an enquiry " +
                "about your products and services.\n\n" +
                "Thank you.";

            openWhatsApp(message, phone);

        });

    });


    /* ==========================================
       9. CONTACT FORM AND WHATSAPP MESSAGING
       ========================================== */

    const contactForm =
        document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                // Retrieve customer information

                const fullName =
                    document.getElementById("full-name")
                    .value.trim();

                const phoneNumber =
                    document.getElementById("phone-number")
                    .value.trim();

                const subject =
                    document.getElementById("subject")
                    .value.trim();

                const recipient =
                    document.getElementById("recipient")
                    .value.trim();

                const message =
                    document.getElementById("message")
                    .value.trim();


                // Validate empty fields

                if (
                    !fullName ||
                    !phoneNumber ||
                    !subject ||
                    !recipient ||
                    !message
                ) {

                    alert("Please complete all fields.");

                    return;

                }


                // Validate customer name

                if (fullName.length < 2) {

                    alert("Please enter a valid full name.");

                    return;

                }


                // Validate customer phone number

                const cleanPhone = phoneNumber.replace(
                    /[\s()-]/g,
                    ""
                );

                const phonePattern = /^\+?\d{7,15}$/;

                if (!phonePattern.test(cleanPhone)) {

                    alert("Please enter a valid phone number.");

                    return;

                }


                // Validate selected recipient

                if (!businessNumbers.includes(recipient)) {

                    alert("Please select a valid recipient.");

                    return;

                }


                // Format WhatsApp message

                const whatsappMessage =
                    "Hello " + businessName + ".\n\n" +

                    "*CUSTOMER ENQUIRY*\n" +
                    "------------------------\n\n" +

                    "*Full Name:* " + fullName + "\n" +

                    "*Phone Number:* " + phoneNumber + "\n" +

                    "*Subject:* " + subject + "\n\n" +

                    "*Message:*\n" + message + "\n\n" +

                    "------------------------\n" +

                    "Sent from AY SAHABEE Store Website.\n\n" +

                    "Thank you.";


                // Open selected WhatsApp account

                openWhatsApp(
                    whatsappMessage,
                    recipient
                );


                // Keep form information until customer
                // confirms sending the WhatsApp message.

            }
        );

    }


    /* ==========================================
       10. PHASE 10: CUSTOMER TESTIMONIALS
       ========================================== */

    const reviewBtn =
        document.getElementById("review-btn");

    if (reviewBtn) {

        reviewBtn.addEventListener("click", function () {

            const reviewMessage =
                "Hello " + businessName + ".\n\n" +

                "*CUSTOMER REVIEW*\n\n" +

                "*Full Name:*\n\n" +

                "*Product Purchased:*\n\n" +

                "*Rating (1 - 5):*\n\n" +

                "*My Experience:*\n\n" +

                "*Suggestions:*\n\n" +

                "Thank you.";

            openWhatsApp(
                reviewMessage,
                businessWhatsApp
            );

        });

    }


    /* ==========================================
       11. PHASE 11: SPECIAL OFFERS AND ENQUIRIES
       ========================================== */

    const offerButtons =
        document.querySelectorAll(".offer-btn");

    offerButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const enquiry =
                button.dataset.enquiry ||
                "General Enquiry";

            const offerMessage =
                "Hello " + businessName + ".\n\n" +

                "*BUSINESS ENQUIRY*\n\n" +

                "*Subject:* " + enquiry + "\n\n" +

                "I would like to receive more information " +
                "about this service, current prices " +
                "and product availability.\n\n" +

                "Thank you.";

            openWhatsApp(
                offerMessage,
                businessWhatsApp
            );

        });

    });


    /* ==========================================
       12. PHASE 13: FAQ ACCORDION
       ========================================== */

    const faqItems =
        document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (item.open) {

                faqItems.forEach(function (otherItem) {

                    if (otherItem !== item) {

                        otherItem.open = false;

                    }

                });

            }

        });

    });


    /* ==========================================
       13. PHASE 14: BUSINESS OPENING STATUS
       ========================================== */

    const businessStatus =
        document.getElementById("business-status");

    const statusText =
        document.getElementById("status-text");

    const businessTime =
        document.getElementById("business-time");


    // Get the current time in Nigeria

    function getNigeriaTime() {

        const now = new Date();

        const formatter = new Intl.DateTimeFormat(

            "en-GB",

            {
                timeZone: businessTimezone,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hourCycle: "h23"
            }

        );

        const parts = formatter.formatToParts(now);

        const time = {};

        parts.forEach(function (part) {

            if (part.type !== "literal") {

                time[part.type] = part.value;

            }

        });

        return {

            hour: Number(time.hour),

            minute: Number(time.minute),

            second: Number(time.second),

            date: now

        };

    }


    // Check whether the store is open

    function updateBusinessStatus() {

        if (!businessStatus || !statusText) return;

        const nigeriaTime = getNigeriaTime();

        const currentMinutes =
            nigeriaTime.hour * 60 +
            nigeriaTime.minute;

        const openingMinutes = openingHour * 60;

        const closingMinutes = closingHour * 60;

        const isOpen =
            currentMinutes >= openingMinutes &&
            currentMinutes < closingMinutes;


        // Update status classes

        businessStatus.classList.toggle(
            "open",
            isOpen
        );

        businessStatus.classList.toggle(
            "closed",
            !isOpen
        );


        // Display business status

        if (isOpen) {

            statusText.textContent =
                "We Are Open - Closes at 10:00 PM";

        } else {

            const nextOpening =
                currentMinutes < openingMinutes
                    ? "Opens Today at 7:00 AM"
                    : "Opens Tomorrow at 7:00 AM";

            statusText.textContent =
                "Currently Closed - " + nextOpening;

        }


        // Display current Nigerian time

        if (businessTime) {

            const formattedTime =
                new Intl.DateTimeFormat(

                    "en-NG",

                    {
                        timeZone: businessTimezone,
                        weekday: "long",
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true
                    }

                ).format(nigeriaTime.date);

            businessTime.textContent =
                "Nigeria Time: " + formattedTime + " (WAT)";

        }

    }


    // Initialize opening status

    updateBusinessStatus();


    // Update business status every 30 seconds

    setInterval(updateBusinessStatus, 30000);


    /* ==========================================
       14. PHASE 15: SOCIAL MEDIA SHARING
       ========================================== */

    const shareWhatsApp =
        document.getElementById("share-whatsapp");

    const shareFacebook =
        document.getElementById("share-facebook");

    const shareCopy =
        document.getElementById("share-copy");

    const shareNative =
        document.getElementById("share-native");

    const shareMessage =
        document.getElementById("share-message");


    // Retrieve website URL without section anchor

    const websiteURL = new URL(window.location.href);

    websiteURL.hash = "";

    websiteURL.search = "";

    const shareURL = websiteURL.href;


    // Website sharing description

    const shareTitle = businessName;

    const shareDescription =
        "Discover AY SAHABEE Provision & Cosmetics Store. " +

        "Your trusted destination for quality provisions, " +

        "cosmetics, perfumes and household essentials " +

        "in Doma, Nasarawa State, Nigeria.";


    // Check whether the website has a public-style URL

    function canShareWebsite() {

        const hostname = websiteURL.hostname;

        const isLocal =
            websiteURL.protocol === "file:" ||
            hostname === "localhost" ||
            hostname === "127.0.0.1" ||
            hostname === "0.0.0.0" ||
            hostname === "[::1]" ||
            hostname.startsWith("192.168.") ||
            hostname.startsWith("10.") ||
            /^172\.(1[6-9]|2\d|3[01])\./.test(hostname);

        if (isLocal) {

            showShareMessage(
                "Deploy your website before sharing its link."
            );

            return false;

        }

        return true;

    }


    // Display sharing notification

    let shareMessageTimer;

    function showShareMessage(message) {

        if (!shareMessage) return;

        clearTimeout(shareMessageTimer);

        shareMessage.textContent = message;

        shareMessageTimer = setTimeout(function () {

            shareMessage.textContent = "";

        }, 5000);

    }


    // Share website through WhatsApp

    if (shareWhatsApp) {

        shareWhatsApp.addEventListener(
            "click",
            function () {

                if (!canShareWebsite()) return;

                const message =
                    shareDescription + "\n\n" + shareURL;

                const url =
                    "https://wa.me/?text=" +
                    encodeURIComponent(message);

                window.open(
                    url,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }


    // Share website through Facebook

    if (shareFacebook) {

        shareFacebook.addEventListener(
            "click",
            function () {

                if (!canShareWebsite()) return;

                const url =
                    "https://www.facebook.com/sharer/sharer.php?u=" +
                    encodeURIComponent(shareURL);

                window.open(
                    url,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }


    // Copy website link

    async function copyWebsiteLink() {

        if (!canShareWebsite()) return;

        try {

            if (!navigator.clipboard) {

                throw new Error("Clipboard unavailable");

            }

            await navigator.clipboard.writeText(shareURL);

            showShareMessage(
                "Website link copied successfully!"
            );

        } catch (error) {

            window.prompt(
                "Copy the website link below:",
                shareURL
            );

        }

    }


    // Copy link button

    if (shareCopy) {

        shareCopy.addEventListener(
            "click",
            copyWebsiteLink
        );

    }


    // Native mobile sharing

    if (shareNative) {

        shareNative.addEventListener(
            "click",
            async function () {

                if (!canShareWebsite()) return;

                if (navigator.share) {

                    try {

                        await navigator.share({

                            title: shareTitle,

                            text: shareDescription,

                            url: shareURL

                        });

                    } catch (error) {

                        if (error.name !== "AbortError") {

                            await copyWebsiteLink();

                        }

                    }

                } else {

                    await copyWebsiteLink();

                }

            }
        );

    }


    /* ==========================================
       15. AUTOMATIC COPYRIGHT YEAR
       ========================================== */

    const currentYear =
        document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* ==========================================
       16. BACK TO TOP BUTTON
       ========================================== */

    const backToTop =
        document.getElementById("back-to-top");

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }

    if (backToTop) {

        window.addEventListener(

            "scroll",

            updateBackToTop,

            {
                passive: true
            }

        );

        backToTop.addEventListener(
            "click",
            function () {

                window.scrollTo({

                    top: 0,

                    behavior: reducedMotion.matches
                        ? "auto"
                        : "smooth"

                });

            }
        );

        updateBackToTop();

    }


    /* ==========================================
       17. SCROLL REVEAL ANIMATIONS
       ========================================== */

    const revealElements = document.querySelectorAll(

        ".section-heading, " +

        ".about-image, " +

        ".about-content, " +

        ".mission-card, " +

        ".service-card, " +

        ".staff-card, " +

        ".product-card, " +

        ".stat-card, " +

        ".gallery-item, " +

        ".testimonial-card, " +

        ".offer-card, " +

        ".contact-information, " +

        ".contact-form-container"

    );

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "revealed"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.05
            }

        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal-pending");

            revealObserver.observe(element);

        });


        // Disable pending animations if preference changes

        reducedMotion.addEventListener(
            "change",
            function (event) {

                if (event.matches) {

                    revealObserver.disconnect();

                    revealElements.forEach(function (element) {

                        element.classList.remove(
                            "reveal-pending"
                        );

                    });

                }

            }
        );

    }


    /* ==========================================
       18. IMAGE ERROR HANDLING
       ========================================== */

    const websiteImages = document.querySelectorAll(

        ".staff-image img, " +

        ".product-image img, " +

        ".about-image img, " +

        ".gallery-item img"

    );


    // Create fallback image

    const fallbackSVG = `

        <svg xmlns="http://www.w3.org/2000/svg"
            width="600"
            height="400"
            viewBox="0 0 600 400">

            <rect width="600"
                height="400"
                fill="#edf2ef"/>

            <rect x="250"
                y="90"
                width="100"
                height="100"
                rx="12"
                fill="#123c32"/>

            <path d="M275 145 L290 160 L325 120"
                fill="none"
                stroke="#d4af37"
                stroke-width="7"
                stroke-linecap="round"
                stroke-linejoin="round"/>

            <text x="300"
                y="240"
                text-anchor="middle"
                font-family="Arial"
                font-size="24"
                font-weight="bold"
                fill="#123c32">

                AY SAHABEE

            </text>

            <text x="300"
                y="275"
                text-anchor="middle"
                font-family="Arial"
                font-size="15"
                fill="#666666">

                Image Not Available

            </text>

        </svg>

    `;

    const fallbackImage =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(fallbackSVG);


    // Replace unavailable images

    websiteImages.forEach(function (image) {

        function handleImageError() {

            if (image.dataset.fallbackApplied === "true") {

                return;

            }

            image.dataset.fallbackApplied = "true";

            image.src = fallbackImage;

        }

        image.addEventListener(
            "error",
            handleImageError
        );

        if (
            image.complete &&
            image.naturalWidth === 0
        ) {

            handleImageError();

        }

    });


    /* ==========================================
       19. WEBSITE INITIALIZATION
       ========================================== */

    console.log(
        "AY SAHABEE Provision & Cosmetics Store"
    );

    console.log(
        "Website JavaScript initialized."
    );

    console.log(
        "Phase 1 to Phase 15 features loaded."
    );

});


/* ==========================================
   END OF AY SAHABEE STORE JAVASCRIPT
   ========================================== */
