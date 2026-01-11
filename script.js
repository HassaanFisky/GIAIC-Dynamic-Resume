document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');
    const successMessage = document.querySelector('#success-message');

    console.log('Form Submitted');
    console.log('Name:', nameInput.value);
    console.log('Email:', emailInput.value);
    console.log('Message:', messageInput.value);
    
    // Display success message
    successMessage.textContent = "Thank you for reaching out! Your message has been sent.";
    successMessage.classList.remove('hidden');

    // Clear form fields
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
});
