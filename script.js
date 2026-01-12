document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');
    const statusMessage = document.querySelector('#status-message');

    console.log('Form Submitted');
    console.log('Name:', nameInput.value);
    console.log('Email:', emailInput.value);
    console.log('Message:', messageInput.value);
    
    statusMessage.textContent = "Thank you for reaching out! Your message has been sent.";
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
});
