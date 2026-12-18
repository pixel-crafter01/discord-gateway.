/**
 * Discord Gateway - script.js
 * Handles: mobile menu, sticky header, scroll reveal animations,
 * smooth scrolling, back-to-top button, and Discord invite safety check.
 */

document.addEventListener("DOMContentLoaded", function () {
  // ============================
  // 1. MOBILE MENU TOGGLE
  // ============================
  var menuToggle = document.getElementById("menu-toggle");
  var navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    // Open/close menu when the hamburger button is clicked
    menuToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close the menu when a nav link is clicked (useful on mobile)
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
      });
    });

    // Close the menu if the user clicks outside of it
    document.addEventListener("click", function (event) {
      var clickedInsideMenu = navLinks.contains(event.target);
      var clickedToggle = menuToggle.contains(event.target);
      if (!clickedInsideMenu && !clickedToggle && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  // ============================
  // 2. STICKY HEADER ON SCROLL
  // ============================
  var header = document.getElementById("site-header");

  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // run once on load

  // ============================
  // 3. REVEAL ELEMENTS ON SCROLL
  // ============================
  var revealElements = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    var windowHeight = window.innerHeight;
    var revealPoint = 100; // how far from the bottom of the screen to trigger

    revealElements.forEach(function (el) {
      var elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - revealPoint) {
        el.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll, { passive: true });
  // Run on load so elements already in view appear right away
  revealOnScroll();
  // Also run after a short delay (helps when fonts/images shift layout)
  setTimeout(revealOnScroll, 200);

  // ============================
  // 4. SMOOTH SCROLL FOR LINKS
  // ============================
  // (CSS scroll-behavior handles most cases, but this adds header offset)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      var targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      var target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();

      var headerHeight = header ? header.offsetHeight : 0;
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 10;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    });
  });

  // ============================
  // 5. BACK TO TOP BUTTON
  // ============================
  var backToTop = document.getElementById("back-to-top");

  function handleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", handleBackToTop, { passive: true });
  handleBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ============================
  // 6. DISCORD INVITE LINK CHECK
  // ============================
  // Friendly reminder if the placeholder link hasn't been replaced yet.
  var discordLinks = document.querySelectorAll(".js-discord-link");
  var PLACEHOLDER = "YOUR_DISCORD_INVITE_LINK";

  discordLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href");
      if (href === PLACEHOLDER) {
        event.preventDefault();
        alert(
          "Your Discord invite link isn't set yet!\n\n" +
          "Open index.html and replace YOUR_DISCORD_INVITE_LINK with your real Discord invite link " +
          "(for example: https://discord.gg/yourcode)."
        );
      }
    });
  });

  // ============================
  // 7. FOOTER YEAR
  // ============================
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
