function GameBoard(){
    let board = ["", "", "", "", "", "", "", "", ""];

    function getBoard(){
        return board;
    }

    function placeMarker(index, marker){
        if (board[index] !== ""){
            return false
        }
        board[index] = marker;
        return true;
    }

    function resetBoard(){
        for (let i = 0; i < board.length; i++){
            board[i] = "";
        }
    }

    return {
        getBoard,
        placeMarker,
        resetBoard
    };
}

function GameController(){

    let gameOver = false;

    const name1 = prompt('player 1: ').toUpperCase();
    const marker1 = 'X';
    const player1 = createPlayer(name1, marker1);

    const name2 = prompt('player 2: ').toUpperCase();
    const marker2 = 'O';
    const player2 = createPlayer(name2, marker2);

    let currentPlayer = player1;

    display.textContent = `${currentPlayer.name}'S TURN`;

    function playRound(index){

        if (gameOver){
            return null;
        }

        display.textContent = `${currentPlayer.name}'S TURN`;

        let success = gameBoard.placeMarker(index, currentPlayer.marker);

        if (!success){
            return null;
        }

        const playedMarker = currentPlayer.marker;


        if(checkWinner()){
            console.log(gameBoard.getBoard());
            display.textContent = `${currentPlayer.name} WINS`;
            gameOver = true;
            return playedMarker;
        }

        switchPlayer();
        
        return playedMarker;
    }
    
    function switchPlayer(){
        if (currentPlayer === player1){
            currentPlayer = player2;
        }
        else{
            currentPlayer = player1;
        }
        display.textContent = `${currentPlayer.name}'S TURN`;
    }

    function checkWinner(){
        const winningCombinations = [
            [0,1,2],
            [3,4,5],
            [6,7,8],

            [0,3,6],
            [1,4,7],
            [2,5,8],

            [0,4,8],
            [2,4,6]
        ]

        const board = gameBoard.getBoard();

        for (const winningCombination of winningCombinations) {
            if (board[winningCombination[0]] === currentPlayer.marker && board[winningCombination[1]] === currentPlayer.marker && board[winningCombination[2]] === currentPlayer.marker){
                return true;
            }
        }
        return false;
    }

    function resetGame(){
        gameBoard.resetBoard();
        gameOver = false;
        currentPlayer = player1;
        display.textContent = 'PRESS PLAY TO START!'
    }

    return {
        playRound,
        resetGame,
    }
}

function createPlayer(name, marker){

    return {name, marker};
}

let gameBoard;
let gameController;

//UI

const display = document.querySelector('.display');

const playButton = document.querySelector('.playBtn');
playButton.addEventListener('click', () => {
    gameBoard = GameBoard();
    gameController = GameController();
})

document.querySelectorAll('.gridBtn').forEach((btn, index) => {
    btn.addEventListener('click', () => {
        if (!gameController) return;

        const marker = gameController.playRound(index);

        if (marker){
            btn.textContent = marker;
        }
    });
})

const resetBtn = document.querySelector('.resetBtn');
resetBtn.addEventListener('click', () => {
    if (!gameController) return;

    gameController.resetGame();

    document.querySelectorAll('.gridBtn').forEach(btn => {
        btn.textContent = "";
        btn.disabled = false;
    })
})