// --- 1. GLOBAL INITIALIZATION & THEME MANAGEMENT ---
const toggleSwitch = document.querySelector('#checkbox');
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
    document.body.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light' && toggleSwitch) {
        toggleSwitch.checked = true;
    }
}

function applyTheme(isLight) {
    if (isLight) {
        document.body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
    }
}

function switchTheme(e) {
    const isLight = e.target.checked;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || prefersReducedMotion) {
        applyTheme(isLight);
        return;
    }

    const toggle = document.querySelector('.theme-switch-wrapper');
    const rect = toggle ? toggle.getBoundingClientRect() : null;
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => applyTheme(isLight));

    transition.ready.then(() => {
        document.documentElement.animate(
            {
                clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`]
            },
            {
                duration: 700,
                easing: 'ease-in-out',
                pseudoElement: '::view-transition-new(root)'
            }
        );
    });
}
toggleSwitch?.addEventListener('change', switchTheme, false);

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (!loader) return;

    loader.classList.add('loader-hidden');

    loader.addEventListener('transitionend', () => loader.remove(), { once: true });

    // Safety net: if transitionend never fires, force-remove after 1s
    setTimeout(() => loader.remove(), 1000);
});



// --- 3. CONSOLIDATED SCROLL MANAGEMENT (Progress + Active     ) ---
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    // Scroll Progress Bar
    const scrollBar = document.getElementById('scroll-progress');
    if (scrollBar) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
        scrollBar.style.width = progress + '%';
    }

    // Active Section Link Highlighter & Reveal Animations
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }

        if (window.scrollY >= sectionTop - 250) {
            section.classList.add('active-reveal');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && current && href.includes(current)) {
            link.classList.add('active');
        }
    });
});


// --- 4. STATE-OF-THE-ART DUAL-LAYER PRECISION CURSOR ---
(function initModernCursor() {
    // Disable on touch devices or small screens
    if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768) {
        return;
    }

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';

    const outline = document.createElement('div');
    outline.className = 'cursor-outline';

    document.body.appendChild(dot);
    document.body.appendChild(outline);

    let mouseX = -100;
    let mouseY = -100;
    let outlineX = -100;
    let outlineY = -100;
    let isVisible = false;

    // Zero-lag tracking for the center dot
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;

        if (!isVisible) {
            isVisible = true;
            dot.classList.add('visible');
            outline.classList.add('visible');
            outlineX = mouseX;
            outlineY = mouseY;
        }
    });

    // Silky smooth trailing physics for the outer ring via LERP (Linear Interpolation)
    function animateCursor() {
        const ease = 0.18; // smooth spring responsiveness
        outlineX += (mouseX - outlineX) * ease;
        outlineY += (mouseY - outlineY) * ease;

        outline.style.left = `${outlineX}px`;
        outline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Interactive element hover detection (cards, buttons, links, chips, badges)
    const interactiveSelectors = 'a, button, input, textarea, .btn, .stack-badge, .project-card, .cert-card, .theme-switch, .social-icons a, .contact-link, .stat-box, .chat-toggle-btn, .chat-suggestion, .tech-icon, .nav-cta';

    document.addEventListener('mouseover', (e) => {
        const target = e.target.closest(interactiveSelectors);
        if (target) {
            if (target.matches('input, textarea')) {
                dot.classList.add('text-mode');
                outline.classList.add('text-mode');
            } else {
                dot.classList.remove('text-mode');
                outline.classList.remove('text-mode');
                outline.classList.add('hover');
                dot.classList.add('hover');
            }
        }
    });

    document.addEventListener('mouseout', (e) => {
        const target = e.target.closest(interactiveSelectors);
        if (target) {
            outline.classList.remove('hover');
            dot.classList.remove('hover');
            dot.classList.remove('text-mode');
            outline.classList.remove('text-mode');
        }
    });

    // Mousedown / Mouseup spring feedback
    document.addEventListener('mousedown', () => {
        outline.classList.add('clicking');
        dot.classList.add('clicking');
    });

    document.addEventListener('mouseup', () => {
        outline.classList.remove('clicking');
        dot.classList.remove('clicking');
    });

    // Window boundary exit & enter
    document.addEventListener('mouseleave', () => {
        isVisible = false;
        dot.classList.remove('visible');
        outline.classList.remove('visible');
    });

    document.addEventListener('mouseenter', () => {
        isVisible = true;
        dot.classList.add('visible');
        outline.classList.add('visible');
    });
})();


// --- 5. DOM CONTENT LOADED DEPENDENCIES ---
document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Toggle
    const menuIconContainer = document.getElementById('menu-icon');
    const navbar = document.getElementById('navbar');

    if (menuIconContainer && navbar) {
        const icon = menuIconContainer.querySelector('i');

        menuIconContainer.addEventListener('click', () => {
            navbar.classList.toggle('active');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // Typed.js Integration
    if (document.querySelector('.typing-text') && typeof Typed !== 'undefined') {
        new Typed('.typing-text', {
            strings: [
                'Poging Problem Solver',
                'UI/UX Designer',
                'Junior Software Developer'
            ],
            typeSpeed: 80,
            backSpeed: 40,
            backDelay: 3000, 
            loop: true
        });
    }

    // Chat Window Elements
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const sendChatBtn = document.getElementById('send-chat');
    const chatTyping = document.getElementById('chat-typing');

    function resetSendButton() {
        if (sendChatBtn) {
            sendChatBtn.disabled = true;
        }
    }

    function activateSendButton() {
        if (sendChatBtn) {
            sendChatBtn.disabled = false;
        }
    }

    function showTyping() {
        if (chatTyping) {
            chatTyping.style.display = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }

    function hideTyping() {
        if (chatTyping) chatTyping.style.display = 'none';
    }

    chatToggle?.addEventListener('click', () => {
        chatWindow?.classList.add('show');
        chatInput?.focus();
    });

    closeChat?.addEventListener('click', () => {
        chatWindow?.classList.remove('show');
    });

    // ESC key closes chat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatWindow?.classList.contains('show')) {
            chatWindow.classList.remove('show');
        }
    });

    chatInput?.addEventListener('input', function () {
        if (this.value.trim() !== '') {
            activateSendButton();
        } else {
            resetSendButton();
        }
    });

    // Suggestion chip clicks — fire the same submit flow
    chatMessages?.addEventListener('click', (e) => {
        const chip = e.target.closest('.chat-suggestion');
        if (!chip) return;
        const query = chip.dataset.query;
        if (!query) return;
        chatInput.value = query;
        activateSendButton();
        chatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });

    // CHAT FORM SUBMISSION HANDLER (LOCAL ENGINE)
    chatForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        const message = chatInput.value.trim();
        if (message === '') return;

        // Append user message
        chatMessages.innerHTML += `
            <div class="ai-message ai-message-user">
                <div class="ai-message-bubble">
                    <p>${escapeHtml(message)}</p>
                </div>
            </div>
        `;

        chatInput.value = '';
        resetSendButton();
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Show dedicated typing indicator
        showTyping();

        const text = message.toLowerCase();

        // Simulate network/thinking delay (600ms) for smooth UX
        setTimeout(() => {
            hideTyping();

            let botReply = generateLocalFallback(message);
            botReply = injectInteractiveLinks(text, botReply);

            chatMessages.innerHTML += `
                <div class="ai-message ai-message-bot">
                    <div class="ai-message-bubble">
                        <p>${botReply}</p>
                    </div>
                </div>
            `;

            activateSendButton();
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 600);
    });

    function parseMarkdown(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
    }

    function injectInteractiveLinks(userInput, aiText) {
        if (userInput.includes("cv") || userInput.includes("resume") || userInput.includes("biodata") || userInput.includes("download")) {
            return aiText + `<br><br><a href="CV/Mikko CV Resume.pdf" download class="chat-link-btn" style="display:inline-block; background:#ef4444; color:#fff; padding:6px 12px; border-radius:8px; text-decoration:none; font-size:12px; margin-top:5px; font-weight:500;"><i class="fas fa-file-download"></i> Download Mikko's CV Directly</a>`;
        }
        if (userInput.includes("contact") || userInput.includes("email") || userInput.includes("number") || userInput.includes("social") || userInput.includes("reach")) {
            return aiText + `<br><br><a href="#contact" class="chat-link-btn" style="display:inline-block; background:#2563eb; color:#fff; padding:6px 12px; border-radius:8px; text-decoration:none; font-size:12px; margin-top:5px; font-weight:500;"><i class="fas fa-envelope"></i> Go to Contact Section</a>`;
        }
        if (userInput.includes("certificate") || userInput.includes("cert") || userInput.includes("achievement") || userInput.includes("credential")) {
            return aiText + `<br><br><a href="#certificates" class="chat-link-btn" style="display:inline-block; background:#10b981; color:#fff; padding:6px 12px; border-radius:8px; text-decoration:none; font-size:12px; margin-top:5px; font-weight:500;"><i class="fas fa-award"></i> View My Certificates</a>`;
        }
        if (userInput.includes("project")) {
            return aiText + `<br><br><a href="#portfolio" class="chat-link-btn" style="display:inline-block; background:#f59e0b; color:#fff; padding:6px 12px; border-radius:8px; text-decoration:none; font-size:12px; margin-top:5px; font-weight:500;"><i class="fas fa-tasks"></i> View Projects</a>`;
        }
        return aiText;
    }

    function generateLocalFallback(input) {
        const text = input.toLowerCase();

        if (
            text.includes("ex") ||
            text.includes("love life") ||
            text.includes("girlfriend") ||
            text.includes("gf") ||
            text.includes("status") ||
            text.includes("relationship between joycee and mikko") ||
            (text.includes("joycee") && text.includes("mikko") && text.includes("before")) ||
            (text.includes("joycee") && text.includes("mikko") && text.includes("past"))
        ) {
            return "Mikko Momo is currently single. However, Joycee Batonghinog is his sweet, unforgettable first love and constant inspiration while he focuses on his career path in tech.";
        }

        if (text.includes("friend") || text.includes("kaibigan") || text.includes("barkada") || text.includes("tropa") || text.includes("circle")) {
            const dsscFriends = "Jc, Richard, Vrieth, Joy, Mark, Jan, Charish, Ken, Orlan, Roey, Rency, and Jayson";
            const homies = "Rhea, Mia, Shane, Honny, Phoemela, Jharlyn, Marien, Darrel, Jet, and Bryle";

            if (text.includes("college") || text.includes("dssc") || text.includes("school")) {
                return `Mikko's college friends from DSSC are: ${dsscFriends}.`;
            }

            if (text.includes("homie") || text.includes("outside")) {
                return `Mikko's separate circle of close homies includes: ${homies}.`;
            }

            return `Mikko has two primary support circles.<br><br><strong>DSSC College Friends:</strong> ${dsscFriends}.<br><br><strong>Homies Circle:</strong> ${homies}.`;
        }

        if (text.includes("age") || text.includes("ilang taon") || text.includes("birthday") || text.includes("kapanganakan") || text.includes("born")) {
            return "Mikko Momo is currently 19 years old and turning 20 this year (2026). He is a BSIT student advancing to his 3rd year at DSSC.";
        }
        if (text.includes("download cv") || text.includes("download resume") || text.includes("paano i download") || text.includes("how to download")) {
            return `To download Mikko Momo's CV, you can click the <strong>"Download CV"</strong> button located at the top navigation bar or the profile overview section. <br><br><a href="CV/Mikko CV Resume.pdf" download style="color:#ef4444; text-decoration:underline; font-weight:bold;">👉 Click Here to Download CV Directly</a>`;
        }
        if (text.includes("resume") || text.includes("cv") || text.includes("biodata")) {
            return "You can view and download Mikko's comprehensive professional resume directly from the main navigation menu or by scrolling to his profile overview section.";
        }
        if (text.includes("who are you") || text.includes("who you") || text.includes("your name") || text.includes("identity") || text.includes("about") || text.includes("sino ka")) {
            return "I am Mikko AI Assistant, an intelligent virtual chatbot for Mikko Momo's portfolio. He is a 3rd-year BSIT Student at Davao del Sur State College (DSSC) specializing in full-stack web applications using Laravel, React, and MySQL.";
        }
        if (text.includes("contact") || text.includes("email") || text.includes("number") || text.includes("social") || text.includes("reach") || text.includes("fb") || text.includes("github") || text.includes("linkedin")) {
            return `You can get in touch with Mikko Momo via email at <strong>mikkoymomo@gmail.com</strong> or visit him at Pasig, Kiblawan, Davao del Sur.<br><br><a href="#contact" style="color:#3b82f6; text-decoration:underline;">Go to Contact Section</a>`;
        }
        if (text.includes("location") || text.includes("where do you live") || text.includes("taga saan") || text.includes("address") || text.includes("kiblawan")) {
            return "Mikko Momo is based in Pasig, Kiblawan, Davao del Sur, Philippines.";
        }
        if (text.includes("certificate") || text.includes("cert") || text.includes("achievement") || text.includes("credential") || text.includes("award") || text.includes("dalhin") || text.includes("nasaan ang") || text.includes("patingin") || text.includes("achieve")) {
            return `Sure! Mikko Momo holds several technical accomplishments and academic credentials from his journey at DSSC.<br><br><a href="#certificates" style="color:#10b981; text-decoration:underline; font-weight:bold;">View Certificates Showcase</a>`;
        }
        if (text.includes("skill") || text.includes("tech") || text.includes("language") || text.includes("marunong") || text.includes("kaya mong gawin")) {
            return "Mikko's core technical skillset covers Frontend (HTML5, CSS3, JavaScript), Backend (PHP, Laravel Framework, Java, Python), and Database Infrastructures (MySQL).";
        }
        if (text.includes("laravel") || text.includes("php") || text.includes("backend") || text.includes("mysql") || text.includes("database")) {
            return "Mikko has solid foundations in Backend Development using PHP and the Laravel Framework, alongside managing relational database infrastructures with MySQL.";
        }
        if (text.includes("html") || text.includes("css") || text.includes("javascript") || text.includes("js") || text.includes("frontend")) {
            return "For Frontend Development, Mikko utilizes HTML5, CSS3, and JavaScript to build fully responsive, structured, and interactive user interfaces.";
        }
        if (text.includes("service") || text.includes("offer") || text.includes("hire") || text.includes("work with you")) {
            return "Mikko is a 3rd-year BSIT student open to freelance web development work, academic collaborations, and internship opportunities. Check out his projects to see what he can build!";
        }
        if (text.includes("project") || text.includes("portfolio") || text.includes("gawa") || text.includes("system") || text.includes("sample")) {
            return `Mikko crafts responsive web-based platforms and structural application layouts utilizing secure clean code practices.<br><br><a href="#projects" style="color:#f59e0b; text-decoration:underline;">Browse Portfolio Projects</a>`;
        }
        if (text.includes("inspiration") || text.includes("inspire") || text.includes("motivate") || text.includes("bakit")) {
            return "Mikko's main drivers, inspirations, and core motivations for pursuing excellence in tech are his family, his support system Joycee, his classmates, and his closest friends.";
        }
        if (text.includes("education") || text.includes("college") || text.includes("school") || text.includes("dssc") || text.includes("aral") || text.includes("course") || text.includes("year")) {
            return "Mikko is currently a 3rd-year student studying for his Bachelor of Science in Information Technology (BSIT) degree at Davao del Sur State College (DSSC).";
        }
        if (text.includes("available") || text.includes("status") || text.includes("job") || text.includes("hiring")) {
            return "Mikko is currently open to freelance opportunities, web development projects, and technical collaborations while completing his BSIT degree.";
        }
        if (text.includes("remote") || text.includes("freelance") || text.includes("part time") || text.includes("work setup")) {
            return "Mikko is available for remote work, freelance projects, and part-time developer roles that can fit into his current academic schedule as a BSIT student.";
        }
        if (text.includes("experience") || text.includes("karanasan") || text.includes("years") || text.includes("tagal")) {
            return "Mikko is building his professional experience through academic projects at DSSC, hands-on web development training, and personal projects using Laravel and modern frontend tools.";
        }
        if (text.includes("why hire") || text.includes("bakit ka") || text.includes("advantage")) {
            return "You should hire Mikko because of his strong foundation in full-stack principles (Laravel & MySQL), his dedication to writing clean and secure code, and his adaptability to learn new tech setups quickly.";
        }
        if (text.includes("thank you") || text.includes("thanks") || text.includes("salamat") || text.includes("ty")) {
            return "You're very welcome! If you have any more questions about Mikko's portfolio or projects, just let me know. Have a great day!";
        }
        if (text.includes("hi") || text.includes("hello") || text.includes("greetings") || text.includes("hey") || text.includes("kamusta")) {
            return "Hello! I am Mikko Momo's AI portfolio assistant. Feel free to ask me anything about his skills, services, projects, certificates, education, inspiration, or contact links!";
        }

        return `I can assist you with details regarding Mikko Momo's skills, projects, certificates, education, inspiration, or how to contact him. Please specify what you would like to know!`;
    }

    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }

    if (chatInput) {
        chatInput.addEventListener('focusin', () => {
            setTimeout(() => {
                chatInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 400);
        });
    }
});
// --- CERTIFICATE CARD → MODAL (moved out of inline HTML onclick) ---
document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
        const modalId = card.getAttribute('data-modal');
        const modal = modalId ? document.getElementById(modalId) : card.parentElement.querySelector('.cert-modal');
        if (modal) window.location.hash = modal.id;
    });
});

/* ============================================================
   TECHNOLOGIES & TOOLS — INFINITE MARQUEE
   - Clones every .stack-badge once so the CSS keyframe loop
     (translateX 0 -> -50%) is perfectly seamless.
   - Pauses while the user presses & drags the track
     (hover-pause is handled purely in CSS).
   ============================================================ */
(function () {
    const track = document.getElementById('tech-marquee-track');
    if (!track) return;

    // 1) Duplicate the full badge list once (aria-hidden so screen readers
    //    don't announce the list twice).
    [...track.children].forEach((badge) => {
        const clone = badge.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });

    // 2) Drag-to-pause: any pointer press pauses the animation for as long
    //    as the interaction lasts. Horizontal drag also nudges the track.
    let isDown = false;
    let startX = 0;
    let startOffset = 0; // px already scrolled by the drag

    track.addEventListener('pointerdown', (e) => {
        isDown = true;
        startX = e.clientX;
        track.classList.add('dragging');
        track.setPointerCapture(e.pointerId);
    });

    track.addEventListener('pointermove', (e) => {
        if (!isDown) return;
        // Live horizontal scrub: shift the animation's base position.
        // We use a negative animation-delay trick-free approach: adjust
        // scroll via transform is not possible while animation runs, so we
        // simply pause (CSS .dragging) and track delta for potential future
        // manual offsetting — the pause is the required behavior.
        void (e.clientX - startX); // delta available if manual scrubbing is wanted
    });

    const endDrag = () => {
        isDown = false;
        track.classList.remove('dragging');
    };

    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('pointerleave', endDrag);

    // Prevent badge links/text selection while dragging
    track.addEventListener('dragstart', (e) => e.preventDefault());
})();
