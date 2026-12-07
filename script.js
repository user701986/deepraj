document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value.trim();
      const consent = document.getElementById("consent").checked;

      formFeedback.className = "form-feedback";

      if (!name || !phone || !email || !message) {
        formFeedback.textContent = "Please fill in all required fields before submitting.";
        formFeedback.classList.add("is-error");
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.classList.add("is-error");
        return;
      }

      if (!consent) {
        formFeedback.textContent = "Please accept the Privacy Policy to submit your inquiry.";
        formFeedback.classList.add("is-error");
        return;
      }

      const subject = encodeURIComponent(`New Campaign Inquiry (${service}) - ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\nBrief:\n${message}`
      );

      formFeedback.textContent =
        "Thank you! Opening your email client to send your inquiry to salinakhatu49@gmail.com — or call us directly at +91 8109075995.";
      formFeedback.classList.add("is-success");

      window.location.href = `mailto:salinakhatu49@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }
});
