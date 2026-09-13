function updateAvailabilityStatus() {
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.getElementById('status-text');
    const hour = new Date().getHours();

    const statusBadge = statusText ? statusText.parentElement : null;
    const isLightMode = document.body.getAttribute('data-theme') === 'light';

    if (hour >= 9 && hour < 18) {
        if (statusText) statusText.textContent = 'Available for new projects';
        if (statusBadge) statusBadge.style.setProperty('--current-status-color', '#00aa50');
    } else if (hour >= 18 && hour < 24) {
        if (statusText) statusText.textContent = 'Available for messages';
        if (statusBadge) statusBadge.style.setProperty('--current-status-color', '#ffaa00');
    } else {
        if (statusText) statusText.textContent = 'Offline - Will respond soon';
        if (statusBadge) statusBadge.style.setProperty('--current-status-color', '#ff6b6b');
    }

    if (isLightMode) {
        if (statusBadge) {
            statusBadge.style.setProperty('background', 'transparent', 'important');
            statusBadge.style.setProperty('background-color', 'transparent', 'important');
            statusBadge.style.setProperty('box-shadow', 'none', 'important');
            statusBadge.style.setProperty('backdrop-filter', 'none', 'important');
            statusBadge.style.setProperty('webkit-backdrop-filter', 'none', 'important');
        }
    } else {
        if (statusBadge) {
            statusBadge.style.background = '';
            statusBadge.style.backgroundColor = '';
            statusBadge.style.boxShadow = '';
            statusBadge.style.backdropFilter = '';
            statusBadge.style.webkitBackdropFilter = '';
        }
    }
}

updateAvailabilityStatus();
setInterval(updateAvailabilityStatus, 60000);

const contactForm = document.querySelector('.contact-form-panel');

contactForm?.addEventListener('submit', async function (e) {
    e.preventDefault();

    const form = this;
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;

    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;

    const formData = {
        name: name,
        email: email,
        subject: subject,
        message: message
    };

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Transmitting...';
    submitBtn.disabled = true;

    try {
        const formspreeUrl = "https://formspree.io/f/xyeywjln";

        const response = await fetch(formspreeUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Data Transmitted!';
            submitBtn.style.background = 'linear-gradient(45deg, #00ff7f, #00bcd4)';
            form.reset();
        } else {
            throw new Error("Formspree Submission Failed");
        }

    } catch (error) {
        console.error("Transmission Error:", error);
        submitBtn.innerHTML = '<i class="fas fa-times"></i> Error Transmitting!';
        submitBtn.style.background = '#ff6b6b';
    }

    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
    }, 3000);
});