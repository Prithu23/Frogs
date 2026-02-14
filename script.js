// Get all frogs
const frogs = document.querySelectorAll('.frog');

// Keep track of which frogs are playing
const playingFrogs = new Map();

// Add click event to each frog
frogs.forEach(frog => {
    frog.addEventListener('click', function() {
        toggleFrog(this);
    });
    
    // Keyboard support (1-7 keys)
    document.addEventListener('keydown', function(e) {
        const keyMap = {
            '1': 'f1',
            '2': 'f2',
            '3': 'f3',
            '4': 'f4',
            '5': 'f5',
            '6': 'f6',
            '7': 'f7'
        };
        
        if (keyMap[e.key]) {
            const soundId = keyMap[e.key];
            const frogElement = document.querySelector(`[data-sound="${soundId}"]`);
            toggleFrog(frogElement);
        }
    });
});

// Toggle frog sound on/off
function toggleFrog(frogElement) {
    const soundId = frogElement.getAttribute('data-sound');
    
    // Check if this frog has an image (not a placeholder)
    const frogImg = frogElement.querySelector('.frog-img');
    if (!frogImg) return; // Skip placeholders
    
    // Check if this frog is already playing
    if (playingFrogs.has(soundId)) {
        // STOP the frog
        stopFrog(frogElement, soundId);
    } else {
        // START the frog
        startFrog(frogElement, soundId);
    }
}

// Start playing a frog
function startFrog(frogElement, soundId) {
    const audio = document.getElementById(soundId);
    const frogImg = frogElement.querySelector('.frog-img');
    const frogNumber = soundId.replace('f', ''); // Extract number (f1 -> 1)
    
    // Change to OPEN mouth image (d1_2.png, d2_2.png, etc.)
    frogImg.src = `d${frogNumber}_2.png`;
    
    // Play sound immediately
    audio.currentTime = 0;
    audio.play();
    
    // Add visual effects
    frogElement.classList.add('playing');
    frogElement.classList.add('croaking');
    createRipple(frogElement);
    
    // Remove croaking animation after it plays
    setTimeout(() => {
        frogElement.classList.remove('croaking');
    }, 500);
    
    // Set up interval to repeat every 6.5 seconds
    const intervalId = setInterval(() => {
        audio.currentTime = 0;
        audio.play();
        
        // Bobble animation on each loop
        frogElement.classList.add('croaking');
        createRipple(frogElement);
        
        setTimeout(() => {
            frogElement.classList.remove('croaking');
        }, 500);
    }, 6500); // 6.5 seconds
    
    // Store the interval ID so we can stop it later
    playingFrogs.set(soundId, intervalId);
}

// Stop playing a frog
function stopFrog(frogElement, soundId) {
    const audio = document.getElementById(soundId);
    const intervalId = playingFrogs.get(soundId);
    const frogImg = frogElement.querySelector('.frog-img');
    const frogNumber = soundId.replace('f', ''); // Extract number (f1 -> 1)
    
    // Change back to CLOSED mouth image (d1_1.png, d2_1.png, etc.)
    frogImg.src = `d${frogNumber}_1.png`;
    
    // Stop the interval
    clearInterval(intervalId);
    
    // Stop the audio
    audio.pause();
    audio.currentTime = 0;
    
    // Remove visual effects
    frogElement.classList.remove('playing');
    frogElement.classList.remove('croaking');
    
    // Remove from playing map
    playingFrogs.delete(soundId);
}

// Create ripple effect
function createRipple(frogElement) {
    const ripple = document.createElement('div');
    ripple.classList.add('ripple');
    frogElement.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 1000);
}