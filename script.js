/* =====================================
   İREM BİLGİN | PORTFOLIO JAVASCRIPT
   ===================================== */

document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    setActiveNavLink();
    initScrollReveal();
    initContactForm();
});

/* 1. MOBİL MENÜ */
function initMobileMenu() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    const navItems = navLinks.querySelectorAll("a");
    navItems.forEach(function (item) {
        item.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

/* 2. AKTİF MENÜ BAĞLANTISI */
function setActiveNavLink() {
    const navItems = document.querySelectorAll(".nav-links a");
    if (!navItems.length) return;

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navItems.forEach(function (link) {
        const href = link.getAttribute("href");
        if (!href) return;

        const targetPage = href.split("/").pop();
        link.classList.remove("active");

        if (targetPage === currentPage) {
            link.classList.add("active");
        }
    });
}

/* 3. SCROLL REVEAL ANİMASYONU */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) return;

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }
}

/* 4. İLETİŞİM FORMU */
function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    const feedback = document.getElementById("formMessage");

    if (!contactForm || !feedback) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = nameInput ? nameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const subject = subjectInput ? subjectInput.value.trim() : "";
        const message = messageInput ? messageInput.value.trim() : "";

        feedback.className = "form-message";
        feedback.textContent = "";

        if (!name || !email || !message || (subjectInput && !subject)) {
            feedback.textContent = "Lütfen bütün zorunlu alanları doldurun.";
            feedback.classList.add("error");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            feedback.textContent = "Lütfen geçerli bir e-posta adresi girin.";
            feedback.classList.add("error");
            return;
        }

        feedback.textContent = "Bilgilerin kontrol edildi. Teşekkür ederim!";
        feedback.classList.add("success");
        contactForm.reset();
    });
}