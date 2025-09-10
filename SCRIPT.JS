// Simple form handler (no real backend, just demo)
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const status = document.getElementById('formStatus');
  status.textContent = "Sending...";

  // Simulate sending
  setTimeout(() => {
    status.textContent = "Thanks! I'll get back to you soon.";
    this.reset();
  }, 1000);
});
