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
let feedback = document.getElementById("formFeedback");

// Automatically create the feedback text area below the button if missing in index.html
if (!feedback && contactForm) {
  feedback = document.createElement("p");
  feedback.id = "formFeedback";
  feedback.style.marginTop = "0.75rem";
  contactForm.appendChild(feedback);
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  if (!payload.name || !payload.email || !payload.message) {
    feedback.textContent = "Please complete all fields.";
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 90000);

  if (submitBtn) submitBtn.disabled = true;
  feedback.textContent = "Sending... the server may take a moment to wake up.";

  try {
    const url = `${window.PORTFOLIO_CONFIG.API_BASE_URL}${window.PORTFOLIO_CONFIG.ENDPOINTS.contact}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (response.status === 400) {
      feedback.textContent = "Please check your details (valid email, message under 2000 characters).";
      return;
    }

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    feedback.textContent = "Thanks! Your message has been sent.";
    contactForm.reset();
  } catch (error) {
    console.error("Contact form error:", error);
    feedback.textContent =
      error.name === "AbortError"
        ? "The server took too long to respond. Please try again."
        : "Sorry, something went wrong. Please try again later.";
  } finally {
    clearTimeout(timeoutId);
    if (submitBtn) submitBtn.disabled = false;
  }
});
