document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;

    console.log('Form Submitted');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    
    const status = document.querySelector('#form-status');
    status.textContent = "Thank you for reaching out! Your message has been sent.";
    status.classList.add('text-green-600');

    e.target.reset();

    setTimeout(() => {
        status.textContent = "";
        status.classList.remove('text-green-600');
    }, 5000);
});
