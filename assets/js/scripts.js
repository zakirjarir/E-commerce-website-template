// assets/js/scripts.js
document.addEventListener("DOMContentLoaded", function () {
  // Dark Mode Toggle
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      if (html.getAttribute("data-theme") === "dark") {
        html.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
      } else {
        html.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
      }
    });
    // Load saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) html.setAttribute("data-theme", savedTheme);
  }

  // Cart Functionality (Demo)
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      alert("Product added to cart!");
      // Update cart count (use localStorage for persistence)
      let cartCount = localStorage.getItem("cartCount") || 0;
      cartCount = parseInt(cartCount) + 1;
      localStorage.setItem("cartCount", cartCount);
      document.getElementById("cart-count").textContent = cartCount;
    });
  });

  // Load cart count
  document.getElementById("cart-count").textContent =
    localStorage.getItem("cartCount") || 0;

  // AOS Init for animations
  AOS.init({
    duration: 1000,
    once: true,
  });

  // Quantity Update in Cart (for Cart Page)
  const quantityInputs = document.querySelectorAll(".quantity-input");
  quantityInputs.forEach((input) => {
    input.addEventListener("change", function () {
      // Update total (demo)
      alert("Quantity updated!");
    });
  });
});
