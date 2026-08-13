// =========================================================
// PREMIUM PORTFOLIO JAVASCRIPT
// =========================================================

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you for your message!");

        contactForm.reset();

    });

}

/* =========================================================
   PREMIUM INTRO LOADER
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const introLoader = document.getElementById("introLoader");
    const enterButton = document.getElementById("enterPortfolio");

    if (!introLoader || !enterButton) {
        return;
    }

    // Stop scrolling while intro is visible
    document.body.style.overflow = "hidden";

    enterButton.addEventListener("click", function () {

        // Prevent multiple clicks
        enterButton.disabled = true;

        // Start cinematic exit
        introLoader.classList.add("intro-hidden");

        // Enable portfolio scrolling
        document.body.style.overflow = "";

        // Remove intro after animation
        setTimeout(function () {

            introLoader.style.display = "none";

            // Start portfolio animation
            document.body.classList.add("portfolio-ready");

        }, 1000);

    });

});
