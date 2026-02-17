// Button click functionality
const clickBtn = document.getElementById('clickBtn');
const message = document.getElementById('message');

clickBtn.addEventListener('click', function() {
    message.textContent = 'Button clicked! Website is working properly.';
    message.style.color = '#27ae60';
});

// Form submission functionality
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const messageText = document.getElementById('message-text').value;
    
    formMessage.textContent = `Thank you, ${name}! Your message has been received.`;
    formMessage.style.color = '#27ae60';
    
    // Clear form
    contactForm.reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
