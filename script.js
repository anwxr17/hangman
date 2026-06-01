const wordData = {
    animals: [
        "LION", "TIGER", "BEAR", "PANDA", "WOLF", "FOX", "FROG", "DUCK", "FISH", 
        "ZEBRA", "HORSE", "SHARK", "WHALE", "KOALA", "SNAKE", "MONKEY"
    ],
    things: [
        "CAR", "DESK", "LAMP", "BOOK", "PEN", "DOOR", "CUP", "SHOE", "RING", "BELL",
        "CHAIR", "TABLE", "PHONE", "CLOCK", "TRAIN", "HOUSE"
    ],
    superheroes: [
        "BATMAN", "IRON MAN", "THOR", "HULK", "FLASH", "SUPERMAN", "AQUAMAN",
        "ROBIN", "BLADE", "SPAWN", "VENOM", "CYBORG", "GROOT", "SHAZAM"
    ],
    celebrities: [
        "TOM CRUISE", "BRAD PITT", "WILL SMITH", "LADY GAGA", "DRAKE",
        "JAY Z", "BEYONCE", "MADONNA", "CHER", "PRINCE", "ADELE"
    ]
};

const categoryScreen = document.getElementById('category-screen');
const gameScreen = document.getElementById('game-screen');
const categoryBtns = document.querySelectorAll('.category-btn');
const backBtn = document.getElementById('back-btn');
const categoryNameEl = document.getElementById('category-name');

const wordContainer = document.getElementById('word-container');
const keyboardContainer = document.getElementById('keyboard-container');
const livesCountDisplay = document.getElementById('lives-count');
const figureParts = document.querySelectorAll('.figure-part');

const gameModal = document.getElementById('game-modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalWordReveal = document.getElementById('modal-word-reveal');
const playAgainBtn = document.getElementById('play-again-btn');
const changeCategoryBtn = document.getElementById('change-category-btn');

const themeToggleBtn = document.getElementById('theme-toggle');

let currentCategory = '';
let currentWord = '';
let guessedLetters = [];
let wrongGuesses = 0;
const MAX_MISTAKES = 6;
let gameStatus = 'menu'; // menu, playing, won, lost

function init() {
    setupThemeToggle();
    setupCategorySelection();
    setupModals();
    setupPhysicalKeyboard();
    
    // Create onscreen keyboard
    createKeyboard();
}

function setupThemeToggle() {
    // Check locally stored theme, default to dark
    const storedTheme = localStorage.getItem('hangman-theme');
    if (storedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.removeAttribute('data-theme'); // default is dark
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.hasAttribute('data-theme')) {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('hangman-theme', 'dark');
            themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.setAttribute('data-theme', 'light');
            localStorage.setItem('hangman-theme', 'light');
            themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

function setupCategorySelection() {
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCategory = btn.getAttribute('data-category');
            
            // UI Update
            categoryScreen.classList.remove('active');
            gameScreen.classList.add('active');
            categoryNameEl.textContent = currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
            
            startGame();
        });
    });

    backBtn.addEventListener('click', () => {
        gameScreen.classList.remove('active');
        categoryScreen.classList.add('active');
        gameStatus = 'menu';
    });
}

function setupModals() {
    playAgainBtn.addEventListener('click', () => {
        startGame();
        hideModal();
    });

    changeCategoryBtn.addEventListener('click', () => {
        hideModal();
        gameScreen.classList.remove('active');
        categoryScreen.classList.add('active');
        gameStatus = 'menu';
    });
}

function startGame() {
    gameStatus = 'playing';
    guessedLetters = [];
    wrongGuesses = 0;
    
    // Pick random word
    const words = wordData[currentCategory];
    currentWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
    
    // Update Lives
    updateLivesDisplay();
    
    // Reset Hangman Figure
    figureParts.forEach(part => part.classList.add('hide'));
    
    // Reset Onscreen Keyboard
    const keys = keyboardContainer.querySelectorAll('.key-btn');
    keys.forEach(key => {
        key.disabled = false;
        key.classList.remove('correct', 'incorrect');
    });

    displayWord();
}

function displayWord() {
    wordContainer.innerHTML = '';
    
    let wordHTML = '';
    for (let char of currentWord) {
        if (char === ' ') {
            wordHTML += `<div class="letter-box space"></div>`;
        } else if (guessedLetters.includes(char)) {
            wordHTML += `<div class="letter-box revealed"><span>${char}</span></div>`;
        } else {
            wordHTML += `<div class="letter-box"><span></span></div>`;
        }
    }
    
    wordContainer.innerHTML = wordHTML;
    
    checkWinCondition();
}

function createKeyboard() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    keyboardContainer.innerHTML = '';
    
    letters.forEach(letter => {
        const button = document.createElement('button');
        button.classList.add('key-btn');
        button.id = `key-${letter}`;
        button.textContent = letter;
        
        button.addEventListener('click', () => handleGuess(letter));
        keyboardContainer.appendChild(button);
    });
}

function handleGuess(letter) {
    if (gameStatus !== 'playing' || guessedLetters.includes(letter)) return;
    
    letter = letter.toUpperCase();
    guessedLetters.push(letter);
    
    const keyBtn = document.getElementById(`key-${letter}`);
    if (keyBtn) {
        keyBtn.disabled = true;
    }

    if (currentWord.includes(letter)) {
        if (keyBtn) keyBtn.classList.add('correct');
        displayWord();
    } else {
        if (keyBtn) keyBtn.classList.add('incorrect');
        wrongGuesses++;
        updateLivesDisplay();
        updateHangmanFigure();
        checkLossCondition();
    }
}

function setupPhysicalKeyboard() {
    window.addEventListener('keydown', (e) => {
        if (gameStatus !== 'playing') return;
        
        const letter = e.key.toUpperCase();
        // Check if A-Z
        if (/^[A-Z]$/.test(letter)) {
            handleGuess(letter);
        }
    });
}

function updateLivesDisplay() {
    const remaining = MAX_MISTAKES - wrongGuesses;
    livesCountDisplay.textContent = remaining;
    
    if (remaining <= 2) {
         livesCountDisplay.style.fill = 'var(--error)';
    } else {
         livesCountDisplay.style.fill = 'var(--accent-primary)';
    }
}

function updateHangmanFigure() {
    for(let i = 0; i < wrongGuesses; i++) {
        if(figureParts[i]) {
            figureParts[i].classList.remove('hide');
        }
    }
}

function checkWinCondition() {
    // Check if every letter in the word has been guessed (ignoring spaces)
    const hasWon = currentWord.split('').every(char => char === ' ' || guessedLetters.includes(char));
    
    if (hasWon && gameStatus === 'playing') {
        gameStatus = 'won';
        setTimeout(() => showModal('You Won!', 'win'), 500);
    }
}

function checkLossCondition() {
    if (wrongGuesses >= MAX_MISTAKES && gameStatus === 'playing') {
        gameStatus = 'lost';
        
        // Reveal the rest of the word in red
        const letters = wordContainer.querySelectorAll('.letter-box');
        for (let i = 0; i < currentWord.length; i++) {
            if (currentWord[i] !== ' ' && !guessedLetters.includes(currentWord[i])) {
                letters[i].classList.add('revealed', 'revealed-incorrect');
                letters[i].innerHTML = `<span>${currentWord[i]}</span>`;
            }
        }
        
        setTimeout(() => showModal('Game Over', 'loss'), 800);
    }
}

function showModal(title, type) {
    modalTitle.textContent = title;
    modalTitle.className = type;
    modalWordReveal.textContent = currentWord;
    
    if(type === 'win') {
        modalMessage.innerHTML = `Great job! The word was: <span class="highlight">${currentWord}</span>`;
    } else {
        modalMessage.innerHTML = `Better luck next time! The word was: <span class="highlight">${currentWord}</span>`;
    }
    
    gameModal.classList.add('show');
}

function hideModal() {
    gameModal.classList.remove('show');
}

// Start app
init();
