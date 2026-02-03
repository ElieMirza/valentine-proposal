let noButtonMoveCount = 0;
const yesButton = document.getElementById('yes-btn');
const noButton = document.getElementById('no-btn');

// Sound effects
const sounds = {
    woosh: document.getElementById('woosh-sound'),
    boing: document.getElementById('boing-sound'),
    victory: document.getElementById('victory-sound')
};

// Preload sounds with user interaction fallback
document.addEventListener('click', () => {
    Object.values(sounds).forEach(sound => {
        if (sound) {
            sound.load();
        }
    });
}, { once: true });

function playSound(soundName) {
    const sound = sounds[soundName];
    if (sound) {
        sound.currentTime = 0;
        sound.volume = 0.5;
        sound.play().catch(() => {}); // Ignore autoplay restrictions
    }
}

function moveNoButton() {
    noButtonMoveCount++;
    
    // Play random dodge sound
    const dodgeSounds = ['woosh', 'boing'];
    playSound(dodgeSounds[Math.floor(Math.random() * dodgeSounds.length)]);
    
    // Update shame counter
    updateShameCounter();
    
    // Keep the button within a central area (not too far from center)
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const maxDistance = 150; // Maximum distance from center
    
    // Generate random position within the central area
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * maxDistance;
    let newX = centerX + Math.cos(angle) * distance - noButton.offsetWidth / 2;
    let newY = centerY + Math.sin(angle) * distance - noButton.offsetHeight / 2;
    
    // Make sure it doesn't overlap with the yes button
    const yesRect = yesButton.getBoundingClientRect();
    let attempts = 0;
    while (
        newX < yesRect.right + 50 && 
        newX + noButton.offsetWidth > yesRect.left - 50 &&
        newY < yesRect.bottom + 50 && 
        newY + noButton.offsetHeight > yesRect.top - 50 &&
        attempts < 20
    ) {
        const newAngle = Math.random() * 2 * Math.PI;
        const newDist = Math.random() * maxDistance;
        newX = centerX + Math.cos(newAngle) * newDist - noButton.offsetWidth / 2;
        newY = centerY + Math.sin(newAngle) * newDist - noButton.offsetHeight / 2;
        attempts++;
    }
    
    // Move the no button
    noButton.style.left = newX + 'px';
    noButton.style.top = newY + 'px';
    noButton.style.position = 'fixed';
    
    // Make yes button bigger and pulse more with each dodge
    growYesButton();
    
    // Add some fun messages after several attempts
    updateNoButtonText();
}

function growYesButton() {
    // Add pulsing animation
    yesButton.classList.add('pulsing');
    
    // Increase size with each dodge (up to a reasonable limit)
    const baseSize = 1;
    const growthFactor = 0.1;
    const maxScale = 2.5;
    const newScale = Math.min(baseSize + (noButtonMoveCount * growthFactor), maxScale);
    
    // Also increase padding to make it more prominent
    const basePadding = 15;
    const paddingGrowth = 3;
    const newPadding = basePadding + (noButtonMoveCount * paddingGrowth);
    
    const baseFontSize = 1.3;
    const fontGrowth = 0.1;
    const newFontSize = Math.min(baseFontSize + (noButtonMoveCount * fontGrowth), 2.5);
    
    yesButton.style.padding = `${newPadding}px ${newPadding * 2.5}px`;
    yesButton.style.fontSize = `${newFontSize}rem`;
}

function updateNoButtonText() {
    const messages = [
        "No",
        "Are you sure?",
        "Really?",
        "Think again!",
        "Nope!",
        "Try again!",
        "Can't catch me!",
        "😜",
        "Hehe!",
        "Just say yes!",
        "Come on!",
        "❌",
        "Nice try!",
        "Impossible!",
        "Give up!",
        "Please don't! 🥺",
        "I have feelings!",
        "WHY?! 😢",
        "I'm begging! 😭",
        "*sobs* 😭😭",
        "This is abuse!",
        "I'll tell mom!",
        "Fine, be alone!",
        "JK you can't 😈"
    ];
    
    if (noButtonMoveCount <= messages.length) {
        noButton.textContent = messages[noButtonMoveCount - 1];
    } else {
        // After exhausting messages, cycle through with emojis
        const emojis = ["😜", "🏃", "💨", "🙈", "😂", "🚫", "✨"];
        noButton.textContent = emojis[noButtonMoveCount % emojis.length];
    }
    
    // Shrink no button slightly with each dodge
    const shrinkFactor = Math.max(0.6, 1 - (noButtonMoveCount * 0.03));
    noButton.style.transform = `scale(${shrinkFactor})`;
}

function sayYes() {
    // Play victory sound
    playSound('victory');
    
    // Hide question page
    document.getElementById('question-page').classList.add('hidden');
    
    // Show celebration page
    document.getElementById('celebration-page').classList.remove('hidden');
    
    // Show final rejection stats
    showFinalStats();
    
    // Add confetti effect (using more floating hearts)
    createConfetti();
}

function updateShameCounter() {
    const countElement = document.getElementById('reject-count');
    const leaderboardElement = document.getElementById('leaderboard');
    const shameCounter = document.getElementById('shame-counter');
    
    if (countElement) {
        countElement.textContent = noButtonMoveCount;
        
        // Make counter visible and add shake animation
        shameCounter.classList.add('visible', 'shake');
        setTimeout(() => shameCounter.classList.remove('shake'), 500);
    }
    
    // Update leaderboard message based on attempts
    if (leaderboardElement) {
        if (noButtonMoveCount >= 20) {
            leaderboardElement.textContent = "🏆 WORLD RECORD! Most stubborn wife in history!";
        } else if (noButtonMoveCount >= 15) {
            leaderboardElement.textContent = "🥇 Top 0.1% of stubborn wives worldwide!";
        } else if (noButtonMoveCount >= 10) {
            leaderboardElement.textContent = "🥈 Top 1% of stubborn wives!";
        } else if (noButtonMoveCount >= 5) {
            leaderboardElement.textContent = "🥉 Top 10% of stubborn wives!";
        } else if (noButtonMoveCount >= 3) {
            leaderboardElement.textContent = "Stubbornness level: Rising 📈";
        }
    }
}

function showFinalStats() {
    const statsElement = document.getElementById('final-stats');
    if (statsElement && noButtonMoveCount > 0) {
        statsElement.textContent = `(After ${noButtonMoveCount} failed escape attempts 😏)`;
    }
}

function createConfetti() {
    const colors = ['💕', '💖', '💗', '💓', '💝', '❤️', '🥰', '😍', '💘', '✨'];
    const container = document.querySelector('#celebration-page .floating-hearts');
    
    // Create many more floating hearts/emojis
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = colors[Math.floor(Math.random() * colors.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 4 + 's';
        heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        container.appendChild(heart);
    }
}

// Prevent the no button from being clicked on mobile by moving it on touch
noButton.addEventListener('touchstart', function(e) {
    e.preventDefault();
    moveNoButton();
}, { passive: false });

// Initialize no button position
window.addEventListener('load', function() {
    noButton.style.position = 'relative';
});
