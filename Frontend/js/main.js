const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  if (!payload.name || !payload.email || !payload.message) {
    feedback.textContent = "Please complete all fields.";
    return;
  }

  // API integration will be enabled after you confirm your Spring Boot endpoint.
  // Example:
  // const response = await fetch(`${PORTFOLIO_CONFIG.API_BASE_URL}${PORTFOLIO_CONFIG.ENDPOINTS.contact}`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(payload)
  // });
  // if (!response.ok) throw new Error("Unable to send message");

  feedback.textContent = "Your form is ready. Next, connect it to your Spring Boot POST endpoint.";
});