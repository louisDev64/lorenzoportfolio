// ===== ANIMATION AU SCROLL =====
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

// ===== FORMULAIRE =====
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", e => {
  e.preventDefault();
  message.textContent = "Message envoyé avec succès ✔";
  message.style.color = "green";
  form.reset();
});
