document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const form = e.target;
    const statusMessage = document.querySelector('#status-message');

    console.log('Form Submitted');

    statusMessage.textContent = "Thank you for reaching out! Your message has been sent.";
    form.reset();

    setTimeout(() => {
        statusMessage.textContent = '';
    }, 5000);
});
