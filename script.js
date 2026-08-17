/* =========================
   NAVBAR
========================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", function () {

        navMenu.classList.toggle("open");

        const icon = menuBtn.querySelector("i");

        if (navMenu.classList.contains("open")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

}


/* =========================
   CLOSE NAV AFTER CLICK
========================= */

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("open");

        const icon = menuBtn.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

});


/* =========================
   MENU FILTER
========================= */

const filterButtons = document.querySelectorAll(".filter");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        foodCards.forEach(function (card) {

            const category = card.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(function (element) {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);


/* =========================
   ACTIVE NAVBAR
========================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* =========================
   TESTIMONIAL
========================= */

const testimonials = [

    {
        text: "The food was absolutely amazing. The atmosphere was beautiful and the service was excellent.",
        name: "Aarav Singh",
        initials: "AS"
    },

    {
        text: "A wonderful place for dinner. Everything was fresh, delicious and beautifully presented.",
        name: "Riya Sharma",
        initials: "RS"
    },

    {
        text: "Loved the ambience and the food. Definitely one of my favorite restaurants now.",
        name: "Karan Mehta",
        initials: "KM"
    }

];

let testimonialIndex = 0;

const testimonialText =
    document.getElementById("testimonialText");

const customerName =
    document.getElementById("customerName");

const customerAvatar =
    document.querySelector(".customer-avatar");


function showTestimonial(index) {

    if (!testimonialText || !customerName || !customerAvatar) {
        return;
    }

    testimonialText.style.opacity = "0";

    setTimeout(function () {

        testimonialText.textContent =
            '"' + testimonials[index].text + '"';

        customerName.textContent =
            testimonials[index].name;

        customerAvatar.textContent =
            testimonials[index].initials;

        testimonialText.style.opacity = "1";

    }, 200);

}


const nextTestimonial =
    document.getElementById("nextTestimonial");

const prevTestimonial =
    document.getElementById("prevTestimonial");


if (nextTestimonial) {

    nextTestimonial.addEventListener("click", function () {

        testimonialIndex++;

        if (testimonialIndex >= testimonials.length) {
            testimonialIndex = 0;
        }

        showTestimonial(testimonialIndex);

    });

}


if (prevTestimonial) {

    prevTestimonial.addEventListener("click", function () {

        testimonialIndex--;

        if (testimonialIndex < 0) {
            testimonialIndex = testimonials.length - 1;
        }

        showTestimonial(testimonialIndex);

    });

}


/* =========================
   RESERVATION FORM
========================= */

const reservationForm =
    document.getElementById("reservationForm");

const formMessage =
    document.getElementById("formMessage");


if (reservationForm) {

    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        if (name === "") {

            formMessage.textContent =
                "Please enter your name.";

            formMessage.style.color = "#b54848";

            return;

        }

        formMessage.textContent =
            "Thank you, " + name +
            "! Your table request has been received.";

        formMessage.style.color = "#6e8b65";

        reservationForm.reset();

    });

}


/* =========================
   NEWSLETTER
========================= */

const newsletterForm =
    document.getElementById("newsletterForm");


if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you for subscribing to SARAB!");

        newsletterForm.reset();

    });

}


/* =========================
   BACK TO TOP
========================= */

const topBtn =
    document.getElementById("topBtn");


window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }

});


if (topBtn) {

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================
   CURRENT YEAR
========================= */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =========================
   SET MINIMUM DATE
========================= */

const dateInput = document.getElementById("date");

if (dateInput) {

    const today = new Date();

    const yearValue = today.getFullYear();

    const monthValue =
        String(today.getMonth() + 1).padStart(2, "0");

    const dayValue =
        String(today.getDate()).padStart(2, "0");

    dateInput.min =
        yearValue + "-" + monthValue + "-" + dayValue;

}