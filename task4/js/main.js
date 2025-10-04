// Smooth scrolling for nav links
document.querySelectorAll('header nav a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Example: Hero text animation
const heroText = document.querySelector('.hero h1');
if(heroText){
    let chars = heroText.textContent.split('');
    heroText.textContent = '';
    chars.forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.transition = `all 0.5s ${i * 0.05}s`;
        heroText.appendChild(span);
    });
}
