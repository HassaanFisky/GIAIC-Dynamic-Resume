document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const form = e.target;
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');
    const successMessage = document.querySelector('#success-message');

    // Log form data (optional)
    console.log('Form Submitted');
    console.log('Name:', nameInput.value);
    console.log('Email:', emailInput.value);
    console.log('Message:', messageInput.value);
    
    // Show success message
    successMessage.classList.remove('hidden');

    // Reset form fields
    form.reset();

    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);
});
