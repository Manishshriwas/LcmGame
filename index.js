document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const numberLine = document.getElementById('number-line');
    const startBtn = document.getElementById('start-btn');
    const jumpBtn = document.getElementById('jump-btn');
    const resetBtn = document.getElementById('reset-btn');
    const p1Input = document.getElementById('player1-num');
    const p2Input = document.getElementById('player2-num');
    const gameStatus = document.getElementById('game-status');

    const MAX_NUM = 60; // How long the number line should be

    // Game State
    let p1 = { num: 0, pos: 0, tokenClass: 'player1-token' };
    let p2 = { num: 0, pos: 0, tokenClass: 'player2-token' };
    let lcmFound = false;
    let turn = 'p1';

    // Initialize the Game
    const createNumberLine = () => {
        numberLine.innerHTML = '';
        for (let i = 0; i <= MAX_NUM; i++) {
            const square = document.createElement('div');
            square.classList.add('number-square');
            square.id = `num-${i}`;
            square.textContent = i;
            numberLine.appendChild(square);
        }
    };

    const setupGame = () => {
        resetGame();
        p1.num = parseInt(p1Input.value);
        p2.num = parseInt(p2Input.value);

        if (isNaN(p1.num) || isNaN(p2.num) || p1.num < 2 || p2.num < 2) {
            gameStatus.textContent = 'Please enter valid numbers (2 or greater).';
            return;
        }

        p1Input.disabled = true;
        p2Input.disabled = true;
        startBtn.disabled = true;
        jumpBtn.disabled = false;
        gameStatus.textContent = `Game started! Player 1 jumps by ${p1.num}, Player 2 by ${p2.num}.`;
        
        // Place initial tokens at 0
        placeToken( p1.tokenClass);
        placeToken( p2.tokenClass);
    };

    const takeTurn = () => {
        if (lcmFound) return;

        // Move the player with the smaller current position to keep the race fair
        if (p1.pos <= p2.pos) {
            p1.pos += p1.num;
            placeToken(p1.pos, p1.tokenClass);
            gameStatus.textContent = `Player 1 jumped to ${p1.pos}.`;
        } else {
            p2.pos += p2.num;
            placeToken(p2.pos, p2.tokenClass);
            gameStatus.textContent = `Player 2 jumped to ${p2.pos}.`;
        }

        // Check for LCM
        if (p1.pos === p2.pos) {
            lcmFound = true;
            const lcm = p1.pos;
            gameStatus.innerHTML = `🎉 Meet-Up! The LCM of ${p1.num} and ${p2.num} is <strong>${lcm}</strong>!`;
            document.getElementById(`num-${lcm}`).classList.add('meet-up');
            jumpBtn.disabled = true;
        }
    };

    const placeToken = (position, tokenClass) => {
        if (position > MAX_NUM) {
             gameStatus.textContent = `A player went past ${MAX_NUM}! Try again with smaller numbers.`;
             jumpBtn.disabled = true;
             return;
        }
        const targetSquare = document.getElementById(`num-${position}`);
        const token = document.createElement('div');
        token.classList.add('token', tokenClass);
        targetSquare.appendChild(token);
    };

    const resetGame = () => {
        p1 = { num: 0, pos: 0, tokenClass: 'player1-token' };
        p2 = { num: 0, pos: 0, tokenClass: 'player2-token' };
        lcmFound = false;

        p1Input.disabled = false;
        p2Input.disabled = false;
        startBtn.disabled = false;
        jumpBtn.disabled = true;
        
        createNumberLine(); // Re-draw the board to clear tokens and highlights
        gameStatus.textContent = 'Enter numbers and press Start!';
    };

    // Event Listeners
    startBtn.addEventListener('click', setupGame);
    jumpBtn.addEventListener('click', takeTurn);
    resetBtn.addEventListener('click', resetGame);

    // Initial setup
    createNumberLine();
});