document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const statusMessage = document.getElementById('status-message');
    
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nameInput = document.querySelector('#name');
        const emailInput = document.querySelector('#email');
        const messageInput = document.querySelector('#message');

        // Simulate form submission
        console.log('Form Submitted');
        console.log('Name:', nameInput.value);
        console.log('Email:', emailInput.value);
        console.log('Message:', messageInput.value);

        // Display success message
        statusMessage.textContent = "Thank you for reaching out! Your message has been sent.";
        statusMessage.classList.remove('hidden');

        // Clear form fields
        nameInput.value = '';
        emailInput.value = '';
        messageInput.value = '';

        // Hide the message after a few seconds
        setTimeout(() => {
            statusMessage.textContent = '';
            statusMessage.classList.add('hidden');
        }, 5000);
    });
});
