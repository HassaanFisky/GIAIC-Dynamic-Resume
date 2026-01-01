document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const form = e.target;
    const statusDiv = document.getElementById('form-status');

    // Display success message
    statusDiv.textContent = "Thank you for reaching out! Your message has been sent.";
    
    // Clear the form
    form.reset();

    // Hide the message after 5 seconds
    setTimeout(() => {
        statusDiv.textContent = '';
    }, 5000);
});
