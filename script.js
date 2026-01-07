document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const form = e.target;
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;
    const statusMessage = document.querySelector('#status-message');

    // Clear previous status messages
    statusMessage.textContent = '';
    statusMessage.removeAttribute('role');
    statusMessage.removeAttribute('aria-live');

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    
    // Display success message
    statusMessage.textContent = "Thank you for reaching out! Your message has been sent.";
    statusMessage.setAttribute('role', 'status');
    statusMessage.setAttribute('aria-live', 'polite');

    // Clear form fields
    form.reset();
});
