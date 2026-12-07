// 1. SMOOTH SCROLLING

// Select all links that start with #
const navLinks = document.querySelectorAll('a[href^="#"]');

// Apply smooth scrolling to all navigation links
navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        // Find the section connected to the clicked link
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {

            // Prevent instant jumping
            event.preventDefault();

            // Scroll smoothly to the selected section
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// 2. PRICING PLAN SELECTION

// Select all pricing buttons
const selectButtons = document.querySelectorAll(".pricing-container .btn");

selectButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        // Prevent default link action
        event.preventDefault();

        // Get the selected pricing plan name
        const card = button.closest(".card");
        const plan = card.querySelector("h3").innerText;

        // Display selected plan
        alert("You selected: " + plan);
    });
});


// 3. ORDER BUTTON

// Select the order button from CTA section
const orderButton = document.querySelector(".cta-box .btn");

orderButton.addEventListener("click", function (event) {

    // Prevent default link action
    event.preventDefault();

    // Display confirmation message
    alert("Thank you for choosing SmartPulse Watch! Your order request has been received.");
});