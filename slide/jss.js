// NOTE: Theme toggle (with View Transitions API) and preloader logic
// live in the main script.js — they were removed from here to avoid
// duplicate listeners that broke the smooth expand-outward animation.


document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const sendChatBtn = document.getElementById('send-chat');
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');

    chatToggle?.addEventListener('click', () => {
        chatWindow?.classList.add('show');
        chatInput?.focus();
    });

    closeChat?.addEventListener('click', () => {
        chatWindow?.classList.remove('show');
    });

    function resetSendButton() {
        if (sendChatBtn) {
            sendChatBtn.disabled = true;
            sendChatBtn.style.opacity = "0.5";
        }
    }

    function activateSendButton() {
        if (sendChatBtn) {
            sendChatBtn.disabled = false;
            sendChatBtn.style.opacity = "1";
        }
    }

    chatForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = chatInput.value.trim();
        if (!message) return;

        chatMessages.innerHTML += `<div class="ai-message ai-message-user"><div class="ai-message-bubble"><p>${escapeHtml(message)}</p></div></div>`;
        chatInput.value = "";
        resetSendButton();
        chatMessages.scrollTop = chatMessages.scrollHeight;

        const loadingId = "loading-" + Date.now();
        chatMessages.innerHTML += `<div id="${loadingId}" class="ai-message ai-message-bot"><div class="ai-message-bubble"><p><em>Mikko AI is thinking...</em></p></div></div>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;

        setTimeout(() => {
            document.getElementById(loadingId)?.remove();
            const response = generateLocalFallback(message);
            chatMessages.innerHTML += `<div class="ai-message ai-message-bot"><div class="ai-message-bubble"><p>${response}</p></div></div>`;
            chatMessages.scrollTop = chatMessages.scrollHeight;
            activateSendButton();
        }, 800);
    });

    function generateLocalFallback(input) {
        const text = input.toLowerCase();

        const data = {
            dssc: "Jc Silva, Richard Tanduyan, Vrieth Paul Malilong, Joy Subtientie, Mark Rexan Magnanao, Jan Jherik Torres, Charish Salama, Ken Jacobo Barraba, Orlan Albarracin, Roey Cris Delos Reyes, Rency Tagalicod, and Jayson Gerona Lozada.",
            homies: "Rhea, Mia Kriz, Shane, Honny, Phoemela, Jharlyn Mae, Marien Joy, Darrel, Jet, and Bryle."
        };

        // 1. FIRST LOVE (Special, Positive Focus)
        if (/(first love)/.test(text)) {
            return "Mikko's first love is Joycee Batonghinog. She is his sweet, unforgettable first love and constant source of inspiration.";
        }

        if (/(relationship between mikko and joycee|past niyo ni joycee|history niyo ni joycee|dating before|noon)/.test(text)) {
            return "Mikko and Joycee have a meaningful history together. She was his first love, and even now, the memories they shared continue to inspire Mikko as he grows into his own person and pursues his professional goals.";
        }

        // 2. PAST RELATIONSHIP (General/Professional)
        if (/(past relationship|ex|dating history)/.test(text)) {
            return "Mikko values the lessons from his past experiences, which have helped him grow and focus on his personal and professional goals.";
        }

        // 3. CURRENT STATUS (Clear/Single)
        if (/(status|single|girlfriend|gf)/.test(text)) {
            return "Mikko Momo is currently single. He is fully focused on his studies and building his career in tech.";
        }

        // 4. COMBINED / GENERAL LOVE LIFE
        if (/(love life|inspiration|joycee)/.test(text)) {
            return "Mikko is currently single, but he draws great inspiration from his first love, Joycee Batonghinog. She remains a special part of his journey as he pursues his tech future.";
        }

        // SERVICES SECTION LINK
        if (/(service|services|tulong|matutulungan|ano ang kaya mong gawin)/.test(text)) {
            return `Mikko provides professional services in responsive Web Development, designing user flows, and developing administrative database platforms. <br><br>
            <a href="#services" style="background:#10b981; color:#fff; padding:6px 12px; border-radius:8px; text-decoration:none;">👉 Go to Services Section</a>`;
        }

        // OTHER SECTIONS
        if (/(friend|barkada|homie|tropa|circle|dssc)/.test(text)) {
            return `Mikko's circle includes his DSSC college friends: ${data.dssc}<br><br>And his homies: ${data.homies}`;
        }
        if (/(certificate|cert|achievement)/.test(text)) return `Mikko has earned various technical certifications during his BSIT studies at DSSC. <br><br><a href="#certificates">View Certificates</a>`;
        if (/(project|portfolio|gawa|system)/.test(text)) return `Mikko specializes in web apps and database solutions. <br><br><a href="#portfolio">View Projects</a>`;
        if (/(cv|resume|download)/.test(text)) return `Download CV here:<br><br> <a href="CV/Mikko CV Resume.pdf" download style="background:#ef4444; color:#fff; padding:6px 12px; border-radius:8px; text-decoration:none;">Download CV</a>`;

        return "I am Mikko's AI assistant. Ask me about his projects, skills, college life, or inspirations!";
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": "&#039;" }[m]));
    }
});