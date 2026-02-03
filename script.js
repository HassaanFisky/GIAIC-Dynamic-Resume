document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    
    // Clear the form
    e.target.reset();

    // Show success message
    const successMessage = document.querySelector('#success-message');
    successMessage.classList.remove('hidden');

    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);
});
