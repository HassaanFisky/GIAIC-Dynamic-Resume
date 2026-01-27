document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const form = e.target;
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;
    const successMessage = document.querySelector('#success-message');

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);

    successMessage.textContent = "Thank you for reaching out! Your message has been sent.";
    successMessage.classList.remove('hidden');

    form.reset();

    setTimeout(() => {
        successMessage.classList.add('hidden');
        successMessage.textContent = '';
    }, 5000);
});
