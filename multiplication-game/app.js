let score = 0;
let combo = 0;
let currentAnswer = 0;
let options = [];

const characterEl = document.getElementById('character');
const num1El = document.getElementById('num1');
const num2El = document.getElementById('num2');
const scoreEl = document.getElementById('score');
const comboEl = document.getElementById('combo');
const comboBadge = document.getElementById('combo-badge');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackMessage = document.getElementById('feedback-message');
const optionBtns = [
    document.getElementById('btn0'),
    document.getElementById('btn1'),
    document.getElementById('btn2'),
    document.getElementById('btn3')
];

const emojis = {
    normal: ['🤔', '🤓', '🧐', '👀'],
    correct: ['🎉', '💖', '🥰', '😎', '🚀', '🌟'],
    wrong: ['💦', '😅', '🤯', '😵', '😱']
};

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomEmoji(type) {
    const list = emojis[type];
    return list[Math.floor(Math.random() * list.length)];
}

function generateProblem() {
    characterEl.textContent = getRandomEmoji('normal');
    characterEl.classList.remove('dancing');
    
    // Reset buttons
    optionBtns.forEach(btn => {
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });

    const num1 = getRandomInt(2, 9);
    const num2 = getRandomInt(1, 9);
    currentAnswer = num1 * num2;

    num1El.textContent = num1;
    num2El.textContent = num2;

    // Generate options
    options = [currentAnswer];
    while(options.length < 4) {
        // Generate a plausible fake answer
        const fakeOffset = getRandomInt(-3, 3);
        let fakeAns = currentAnswer + (fakeOffset * num1); 
        if(fakeOffset === 0 || fakeAns <= 0) {
            fakeAns = currentAnswer + getRandomInt(1, 10);
        }
        
        if(!options.includes(fakeAns)) {
            options.push(fakeAns);
        }
    }

    // Shuffle options
    options.sort(() => Math.random() - 0.5);

    // Update buttons
    options.forEach((opt, index) => {
        optionBtns[index].textContent = opt;
    });
}

function checkAnswer(selectedIndex) {
    const selectedAnswer = options[selectedIndex];
    const btn = optionBtns[selectedIndex];

    // Disable all buttons to prevent double clicking
    optionBtns.forEach(b => b.disabled = true);

    if (selectedAnswer === currentAnswer) {
        // Correct!
        score += 10 + (combo * 2);
        combo++;
        scoreEl.textContent = score;
        
        if (combo > 1) {
            comboBadge.style.display = 'inline-block';
            comboEl.textContent = combo;
        }

        btn.classList.add('correct');
        characterEl.textContent = getRandomEmoji('correct');
        characterEl.classList.add('dancing');
        
        triggerConfetti();
        showFeedback("정답이야! 🌟", "var(--tertiary)");
        
        setTimeout(() => {
            generateProblem();
        }, 1500);

    } else {
        // Wrong!
        combo = 0;
        comboBadge.style.display = 'none';
        
        btn.classList.add('wrong');
        characterEl.textContent = getRandomEmoji('wrong');
        
        showFeedback("앗! 다시생각해봐 💦", "var(--primary)");

        setTimeout(() => {
            btn.classList.remove('wrong');
            btn.disabled = false;
            // Enable other buttons again
            optionBtns.forEach(b => {
                if(!b.classList.contains('wrong')) b.disabled = false;
            });
            characterEl.textContent = getRandomEmoji('normal');
        }, 1200);
    }
}

function showFeedback(text, color) {
    feedbackMessage.textContent = text;
    feedbackMessage.style.color = color;
    feedbackOverlay.classList.add('show');
    
    setTimeout(() => {
        feedbackOverlay.classList.remove('show');
    }, 1000);
}

function triggerConfetti() {
    var duration = 2000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      }));
      confetti(Object.assign({}, defaults, { particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      }));
    }, 250);
}

// Start game
generateProblem();
