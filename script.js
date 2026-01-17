document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('#name').value;
    const email = form.querySelector('#email').value;
    const message = form.querySelector('#message').value;
    const status = document.querySelector('#form-status');

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    
    status.textContent = "Thank you for reaching out! Your message has been sent.";
    form.reset();

    setTimeout(() => {
        status.textContent = '';
    }, 5000);
});
