const player1 = 'x';
const player2 = 'o';

let board = [];
let currentPlayer = player1;
let gameActive = false;

const buttons = Array.from(document.getElementsByClassName("button"));
const textArea = document.createElement("span");
textArea.id = "textbox";
textArea.textContent = "";
const container = document.getElementById("container");
container.prepend(textArea);

function newGame() {
    board = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    currentPlayer = player1;
    gameActive = true;
    textArea.textContent = player1 + "'s turn! Click where you want to mark";
    buttons.forEach(button => {
        button.textContent = "";
    });
}

// Set up event listeners once
buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        if (!gameActive || board[index] !== 0) return;

        board[index] = currentPlayer;
        button.textContent = currentPlayer;

        if (checksWinCondition(currentPlayer)) {
            textArea.textContent = "Game over! " + currentPlayer + " wins!";
            gameActive = false;
            setTimeout(newGame, 2000);
        } else if (board.every(cell => cell !== 0)) {
            textArea.textContent = "Game over! It's a draw!";
            gameActive = false;
            setTimeout(newGame, 2000);
        } else {
            currentPlayer = currentPlayer === player1 ? player2 : player1;
            textArea.textContent = currentPlayer + "'s turn!";
        }
    });
});

function getMove(player) {
    textArea.textContent = player + "'s turn! Click where you want to mark";
    buttons = Array.from(document.getElementsByClassName("button"));
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            button.textContent = player;
            currButton = button.id;
        })
    })
    if (board[currButton] == 'x' || board[currButton] == 'o') {
        console.log(currButton);
        textArea.textContent = "spot occupied. ";
        buttons[currButton].removeEventListener("click", () => { });
    }
    playMove(player, currButton);
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            button.textContent = player;
            currButton = button.id;
        })
    })
}

function playMove(player, place) {
    board[place] = player;
    checksWinCondition(player);
    if (player == player1) {
        textArea.textContent = player2 + "'s turn!";
        getMove(player2);
    }
    else {
        textArea.textContent = player1 + "'s turn!";
        getMove(player1);
    }
}

function checksWinCondition(player) {
    const winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    
    return winConditions.some(([a, b, c]) => 
        board[a] === player && board[b] === player && board[c] === player
    );
}

newGame();