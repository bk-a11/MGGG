const button = document.getElementById('loveBtn');
const message = document.getElementById('message');
const particlesContainer = document.getElementById('particles');

const symbols = ['💖','🌸','✨','💐','❤️'];
const messages = [
    "I ❤️ you forever!",
    "You make my day brighter! ☀️",
    "Mama Ontse! 💕",
    "Hugs and kisses! 😘",
    "My gorgeouss gorgeousgirlfriend! 🌸",
    "My pretty pretty pegusus! 🌙"
];

button.addEventListener('click', () => {
    // Random message
    message.textContent = messages[Math.floor(Math.random() * messages.length)];

    // Create multiple particles
    for(let i=0; i<15; i++){
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.textContent = symbols[Math.floor(Math.random()*symbols.length)];

        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.color = `hsl(${Math.random()*360}, 100%, 70%)`;
        particle.style.fontSize = (Math.random()*24 + 16) + 'px';
        particle.style.animationDelay = (Math.random()*0.5) + 's';

        particlesContainer.appendChild(particle);

        setTimeout(() => particle.remove(), 2000);
    }
});