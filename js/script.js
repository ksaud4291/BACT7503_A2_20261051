// Travel NZ - Navigation Menu

// Get the hamburger button and navigation menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

// Open and close the navigation menu
menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    // Update accessibility information
    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change the button symbol
    menuToggle.textContent = isOpen ? "✕" : "☰";
});
