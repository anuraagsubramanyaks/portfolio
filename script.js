/* ==========================================================================
   Personal Portfolio JavaScript — Anuraag Subramanya K.S.
   Handles mobile menu, active navigation highlighting, certificate notice,
   and email copying using simple, beginner-friendly Vanilla JavaScript.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu automatically when a link is clicked
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Highlight the Active Navigation Link While Scrolling
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 110;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // 3. View Certificate Placeholder Handling
  // When you add your real Udemy certificate URL, remove data-placeholder="true" in index.html.
  const viewCertificateBtn = document.getElementById("view-certificate-btn");
  const certificateNotice = document.getElementById("certificate-notice");

  if (viewCertificateBtn && certificateNotice) {
    viewCertificateBtn.addEventListener("click", function (event) {
      const isPlaceholder = viewCertificateBtn.getAttribute("data-placeholder") === "true";
      if (isPlaceholder) {
        event.preventDefault();
        certificateNotice.hidden = false;
      }
    });
  }

  // 4. Copy Email Address Button
  const copyEmailBtn = document.getElementById("copy-email-btn");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      const email = copyEmailBtn.getAttribute("data-email");
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyEmailBtn.textContent = "Copied!";
          setTimeout(function () {
            copyEmailBtn.textContent = "Copy Email";
          }, 2000);
        });
      }
    });
  }
});
