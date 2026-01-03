document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const form = e.target;
    const submitButton = form.querySelector('button[type="submit"]');
    const formStatus = document.querySelector('#form-status');

    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    
    // Disable button and show success message
    submitButton.disabled = true;
    submitButton.textContent = 'Message Sent!';
    formStatus.textContent = "Thank you for reaching out! Your message has been sent.";
    formStatus.className = 'mt-4 text-center text-green-600 font-semibold';
});
