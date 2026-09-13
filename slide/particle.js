
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;
    const colors = ['purple', 'skyblue', 'green'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');


        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.classList.add(randomColor);

        particle.style.left = `${Math.random() * 100}%`;

        const duration = Math.random() * 10 + 5;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * duration}s`;

        container.appendChild(particle);
    }
}

document.addEventListener('DOMContentLoaded', createParticles);
