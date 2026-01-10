document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const form = e.target;
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');
    const status = document.querySelector('#form-status');

    console.log('Form Submitted');
    console.log('Name:', nameInput.value);
    console.log('Email:', emailInput.value);
    console.log('Message:', messageInput.value);

    // Display success message
    status.textContent = "Thank you for reaching out! Your message has been sent.";
    status.classList.remove('hidden');

    // Clear form fields
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';

    // Optional: Hide the message after 5 seconds
    setTimeout(() => {
        status.classList.add('hidden');
        status.textContent = '';
    }, 5000);
});
