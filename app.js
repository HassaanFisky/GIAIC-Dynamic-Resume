document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');

    const name = nameInput.value;
    const email = emailInput.value;
    const message = messageInput.value;

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);

    const successMessage = document.querySelector('#success-message');
    successMessage.textContent = "Thank you for reaching out! Your message has been sent.";

    // Clear form fields
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';

    // Hide the message after 5 seconds
    setTimeout(() => {
        successMessage.textContent = '';
    }, 5000);
});
