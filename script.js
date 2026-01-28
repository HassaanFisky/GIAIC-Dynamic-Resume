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
    
    const statusMessage = document.querySelector('#status-message');
    statusMessage.textContent = "Thank you for reaching out! Your message has been sent.";

    // Clear form fields
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';

    // Hide message after 5 seconds
    setTimeout(() => {
        statusMessage.textContent = '';
    }, 5000);
});
