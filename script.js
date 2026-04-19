function showMsg() {
    // Generate a sleek browser standard alert or custom logic
    alert("Welcome to our AI Web Design Experience! Let's build something amazing.");
}

// Add interactive form logic securely
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Thanks for reaching out, ${name}! Our AI system will process your message.`);
            contactForm.reset();
        });
    }

    // Add staggered fading in animations for grid items (Dynamic interaction)
    const cards = document.querySelectorAll('.feature-card, .about-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.15}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
});
