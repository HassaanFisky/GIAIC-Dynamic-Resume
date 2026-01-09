document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    const successMessage = document.querySelector('#success-message');

    console.log('Form Submitted');
    console.log('Name:', name.value);
    console.log('Email:', email.value);
    console.log('Message:', message.value);
    
    successMessage.textContent = "Thank you for reaching out! Your message has been sent.";

    // Clear the form
    name.value = '';
    email.value = '';
    message.value = '';

    // Optional: Clear the success message after a few seconds
    setTimeout(() => {
        successMessage.textContent = '';
    }, 5000);
});
