const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((item) => observer.observe(item));

const tiltCards = document.querySelectorAll("[data-tilt]");
tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) * 14 - 7).toFixed(2);
    const rotateX = (((y / rect.height) * -14) + 7).toFixed(2);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
  });
});

const toggle = document.querySelector(".mobile-toggle");
const nav = document.querySelector(".nav-links");
if (toggle && nav) {
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
}

const loader = document.querySelector(".page-loader");
window.addEventListener("load", () => {
  if (loader) loader.classList.add("hidden");
});

const form = document.querySelector("#contactForm");
const formNote = document.querySelector("#formNote");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const service = form.querySelector("#service").value.trim();
    const msg = form.querySelector("#msg").value.trim();

    if (!name || !email || !msg) {
      formNote.textContent = "Please fill in all required fields.";
      formNote.className = "form-note error";
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      formNote.textContent = "Please enter a valid email address.";
      formNote.className = "form-note error";
      return;
    }

    const subject = encodeURIComponent(`New Inquiry - ${service}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nProject Details:\n${msg}`
    );
    window.location.href = `mailto:hello@pixelriseagency.com?subject=${subject}&body=${body}`;
    formNote.textContent = "Opening your email app with pre-filled inquiry.";
    formNote.className = "form-note success";
    form.reset();
  });
}
