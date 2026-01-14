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
    
    // Show success message
    successMessage.classList.remove('hidden');

    // Clear form fields
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';

    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);
});
