const isLocal =
  ["localhost", "127.0.0.1"].includes(window.location.hostname) ||
  window.location.protocol === "file:";

window.PORTFOLIO_CONFIG = {
  API_BASE_URL: isLocal
    ? "http://localhost:8080/api"
    : "https://portfolio-1pc6.onrender.com/api",
  ENDPOINTS: {
    contact: "/contact",
    health: "/health"
  }
};
