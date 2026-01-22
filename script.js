document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const form = e.target;

    console.log('Form Submitted');

    const successMessage = document.querySelector('#success-message');
    successMessage.textContent = "Thank you for reaching out! Your message has been sent.";

    form.reset();

    setTimeout(() => {
        successMessage.textContent = '';
    }, 5000);
});
