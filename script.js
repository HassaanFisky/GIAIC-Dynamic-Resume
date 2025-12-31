document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const form = e.target;
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;
    const submitButton = form.querySelector('button[type="submit"]');
    const successMessage = document.querySelector('#success-message');

    // Disable button and show sending status
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);

    // Simulate a network request
    setTimeout(() => {
        // Show success message
        successMessage.textContent = "Thank you for reaching out! Your message has been sent.";

        // Clear the form
        form.reset();

        // Re-enable the button after a delay
        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
            successMessage.textContent = ''; // Clear the message
        }, 3000);

    }, 1000);
});
