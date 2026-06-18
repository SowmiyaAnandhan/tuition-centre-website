// ===============================
// BRIGHT FUTURE TUITION CENTRE
// script.js
// ===============================

// Counter Animation

const counters = document.querySelectorAll(".stat-box h2");

counters.forEach(counter => {

    const updateCounter = () => {

        const text = counter.innerText;

        const target = parseInt(text.replace(/[^0-9]/g, ""));

        if (isNaN(target)) return;

        let current = Number(counter.getAttribute("data-count")) || 0;

        const increment = Math.ceil(target);

        if (current < target) {

            current += increment;

            if (current > target) {
                current = target;
            }

            counter.setAttribute("data-count", current);

            if (text.includes("%")) {
                counter.innerText = current + "%";
            }
            else if (text.includes("+")) {
                counter.innerText = current + "+";
            }
            else {
                counter.innerText = current;
            }

            setTimeout(updateCounter, 20);
        }
    };

    updateCounter();

});

// ===============================
// Enrollment Form Success Message
// ===============================

const enrollForm = document.getElementById("enrollForm");

if (enrollForm) {

    enrollForm.addEventListener("submit", function (e) {

        e.preventDefault();

        enrollForm.style.display = "none";

        const successMessage =
            document.getElementById("successMessage");

        if (successMessage) {
            successMessage.style.display = "block";
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ===============================
// Navbar Shadow on Scroll
// ===============================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.25)";

    }
    else {

        header.style.boxShadow =
            "0 4px 20px rgba(0,0,0,0.15)";

    }

});

// ===============================
// Fade-In Animation
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform =
                "translateY(0px)";
        }

    });

}, {
    threshold: 0.15
});

const elements = document.querySelectorAll(
    ".speciality-card, .stat-box, .contact-card, .course-card"
);

elements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s ease";

    observer.observe(el);

});