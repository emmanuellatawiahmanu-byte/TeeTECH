// IMPORTANT: Replace this with your real business WhatsApp number in international format.
// Ghana example format: 233XXXXXXXXX (digits only; do not include + or spaces).
const WHATSAPP_NUMBER = "+233597467581";

// Replace this with the real email address that should receive contact form enquiries.
const BUSINESS_EMAIL = "emmanuellatawiahmanu@gmail.com";

document.querySelectorAll(".year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

// Product enquiry buttons open WhatsApp with the product name and listed price.
document.querySelectorAll(".order-btn").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    const card = button.closest(".product-card");
    const product = card?.querySelector("h3")?.textContent || "a product";
    const price = card?.querySelector(".price")?.textContent || "";
    if (WHATSAPP_NUMBER.includes("X")) {
      alert("Please add your real WhatsApp number in script.js before using the order buttons.");
      return;
    }
    const message = `Hello, I am interested in ${product} (${price}). Is it available?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  });
});

// This simple contact form prepares an email in the visitor's email application.
// For a form that submits directly on the website, connect a form service or backend.
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (BUSINESS_EMAIL.includes("YOUR_EMAIL")) {
      alert("Please set your real business email in script.js before publishing the website.");
      return;
    }
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  });
}
