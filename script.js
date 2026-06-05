document.addEventListener('DOMContentLoaded', () => {
    // --- Typewriter Effect ---
    const terminalBody = document.getElementById('terminal-text');
    const messages = [
        "> Initializing system...",
        "> Loading assets...",
        "> Applying styles...",
        "> Connecting to Gemini CLI...",
        "> Welcome! This site was built by your AI agent.",
        "> Ready to explore."
    ];

    let messageIndex = 0;
    let charIndex = 0;

    function type() {
        if (messageIndex < messages.length) {
            if (charIndex < messages[messageIndex].length) {
                if (charIndex === 0) {
                    const newLine = document.createElement('div');
                    newLine.id = 'line-' + messageIndex;
                    terminalBody.appendChild(newLine);
                }
                document.getElementById('line-' + messageIndex).textContent += messages[messageIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 30);
            } else {
                messageIndex++;
                charIndex = 0;
                setTimeout(type, 500);
            }
        } else {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            terminalBody.appendChild(cursor);
        }
    }

    type();

    // --- Mouse Parallax for Background Blobs ---
    const blobs = document.querySelectorAll('.blob');
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 30;
            const xOffset = (x - 0.5) * speed;
            const yOffset = (y - 0.5) * speed;
            
            blob.style.marginLeft = xOffset + 'px';
            blob.style.marginTop = yOffset + 'px';
        });
    });

    // --- Card Tilt Interaction ---
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
        });
    });
});
