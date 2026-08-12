const contactForm = document.getElementById("contactForm");
const liveAlertPlaceholder = document.getElementById("liveAlertPlaceholder");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    liveAlertPlaceholder.innerHTML = `
      <div class="alert alert-success alert-dismissible fade show" role="alert">
        Message sent
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
  });
}