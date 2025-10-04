const contactForm = document.querySelector('form');
if(contactForm){
    contactForm.addEventListener('submit', function(e){
        e.preventDefault();
        
        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();
        const message = contactForm.message.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(name === '' || email === '' || message === ''){
            alert('Please fill in all fields.');
            return;
        }

        if(!emailRegex.test(email)){
            alert('Please enter a valid email address.');
            return;
        }

        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}
