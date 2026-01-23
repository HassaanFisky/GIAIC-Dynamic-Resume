document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const form = e.target;
    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const messageInput = form.querySelector('#message');
    const successMessage = document.querySelector('#success-message');

    // Show success message
    successMessage.textContent = "Thank you for reaching out! Your message has been sent.";
    successMessage.style.display = 'block';

    // Clear form fields
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';

    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
        successMessage.textContent = ''; // Clear text for screen readers
    }, 5000);
});
