document.addEventListener('DOMContentLoaded', () => {
    const usernameInput = document.getElementById('usernameInput');
    const searchBtn = document.getElementById('searchBtn');
    const errorMsg = document.getElementById('errorMsg');
    const overlay = document.getElementById('overlay');
    const resultMessage = document.getElementById('resultMessage');
    const closeOverlay = document.getElementById('closeOverlay');

    // Function to generate random number between min and max (inclusive)
    function getRandomCount(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Function to handle the search logic
    function handleSearch() {
        const username = usernameInput.value.trim();
        
        // Reset error message
        errorMsg.textContent = '';

        // Validation: Check if username starts with @
        if (!username.startsWith('@')) {
            errorMsg.textContent = 'Username must start with the "@" symbol.';
            // Add shake animation or visual cue for error
            usernameInput.classList.add('shake');
            setTimeout(() => usernameInput.classList.remove('shake'), 500);
            return;
        }

        if (username.length < 2) {
             errorMsg.textContent = 'Please enter a valid username.';
             return;
        }

        // Generate random count between 200 and 1500
        const count = getRandomCount(200, 1500);

        // Display result in overlay
        resultMessage.innerHTML = `Congratulations, you’ve said gritual <span style="color: #ffeb3b">${count}</span> amount of times.`;
        
        // Show overlay
        overlay.classList.remove('hidden');

        // Start confetti animation
        if (typeof confetti !== 'undefined') {
            confetti.start();
        }
    }

    // Event Listeners
    searchBtn.addEventListener('click', handleSearch);

    usernameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    closeOverlay.addEventListener('click', () => {
        overlay.classList.add('hidden');
        usernameInput.value = ''; // Optional: clear input after closing
        usernameInput.focus();
        if (typeof confetti !== 'undefined') {
            confetti.stop();
        }
    });

    // Close overlay if clicking outside the content
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.add('hidden');
            if (typeof confetti !== 'undefined') {
                confetti.stop();
            }
        }
    });
});

// Add shake animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    .shake {
        animation: shake 0.5s;
        border-color: #e74c3c !important;
    }
`;
document.head.appendChild(style);