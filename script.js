// Get modal elements
const modal = document.getElementById("contactModal");
const btn = document.getElementById("openContactBtn");
const span = document.getElementsByClassName("close-btn")[0];
const form = document.getElementById("contactForm");

// Open modal when 'Contact Us' button is clicked
btn.onclick = function() {
    modal.style.display = "flex";
}

// Close modal when 'X' is clicked
span.onclick = function() {
    modal.style.display = "none";
}

// Close modal if user clicks outside of the form box
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Handle form submission
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevents page from reloading
    
    // You can later add code here to send the form data to your email/server
    
    alert("Thank you! Your message has been received. We will contact you soon.");
    modal.style.display = "none"; // Close modal
    form.reset(); // Clear form fields
});
