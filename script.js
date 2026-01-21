document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const form = e.target;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    // Log submitted data
    console.log('Form Submitted');
    console.log('Name:', name.value);
    console.log('Email:', email.value);
    console.log('Message:', message.value);

    // Create and show success message
    const successMessage = document.createElement('div');
    successMessage.textContent = 'Thank you for reaching out! Your message has been sent.';
    successMessage.className = 'mt-4 text-green-600';
    successMessage.setAttribute('aria-live', 'polite');
    form.appendChild(successMessage);

    // Clear form fields
    name.value = '';
    email.value = '';
    message.value = '';

    // Hide message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
});
