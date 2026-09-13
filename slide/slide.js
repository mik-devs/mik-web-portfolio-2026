const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const traitLabel = document.querySelector('.trait-label');
const traitDescription = document.querySelector('.trait-description');
const currentTrait = document.querySelector('.current-trait');

let currentSlide = 0;
let autoSlideInterval;

const slideData = [
    {
        label: "Fitness Enthusiast",
        description: "Dedicated person who has a strong passion for improving their physical health through regular exercise and an active lifestyle."
    },
    {
        label: "Web Developer",
        description: "Passionate coder who crafts digital experiences with attention to detail"
    },
    {
        label: "Classmates BSIT-2B",
        description: "A friendly and approachable individual who builds strong connections and works well with classmates"
    },
    {
        label: "Determined Spirit",
        description: "A persistent and goal-driven individual who stays committed and never gives up on challenges"
    },
    {
        label: "Gentle Strength",
        description: "Someone whose strength, dedication, and caring heart inspire me every single day"
    },
    {
        label: "Homies",
        description: "Close friends who are loyal, supportive, and always there for each other"
    },
    {
        label: "College Friends",
        description: "Friends I met in college who shared experiences, challenges, and growth together"
    }
];

function showSlide(index) {

    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));


    slides[index].classList.add('active');
    indicators[index].classList.add('active');

    currentTrait.style.opacity = '0';
    setTimeout(() => {
        traitLabel.textContent = slideData[index].label;
        traitDescription.textContent = slideData[index].description;
        currentTrait.style.opacity = '1';
    }, 200);
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function startAutoSlide() {

    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

showSlide(currentSlide);
startAutoSlide();


indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);

        stopAutoSlide();
        startAutoSlide();
    });
});


const slideshowContainer = document.querySelector('.slideshow-container');

slideshowContainer.addEventListener('mouseenter', () => {
    slideshowContainer.style.transform = 'scale(1.02) rotateY(2deg)';
    slideshowContainer.style.filter = 'brightness(1.1)';
});

slideshowContainer.addEventListener('mouseleave', () => {
    slideshowContainer.style.transform = 'scale(1) rotateY(0deg)';
    slideshowContainer.style.filter = 'brightness(1)';
});

document.addEventListener('mousemove', (e) => {
    const particles = document.querySelectorAll('.particle');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    particles.forEach((particle, index) => {
        const speed = (index + 1) * 0.5;
        const moveX = (x - 0.5) * speed * 10;
        const moveY = (y - 0.5) * speed * 10;
        particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});