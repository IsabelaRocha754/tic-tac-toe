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

    const name1 = 'bob';
    const marker1 = 'x';
    const player1 = createPlayer(name1, marker1);

    const name2 = 'stuart';
    const marker2 = 'o';
    const player2 = createPlayer(name2, marker2);

    let currentPlayer = player1;

    function playRound(index){

        if (gameOver){
            return;
        }

        let success = gameBoard.placeMarker(index, currentPlayer.marker);

        if (!success){
            return;
        }

        if(checkWinner()){
            console.log(gameBoard.getBoard());
            console.log(`${currentPlayer.name} wins`);
            gameOver = true;
            return;
        }
        
        switchPlayer();
    }
    
    function switchPlayer(){
        if (currentPlayer === player1){
            currentPlayer = player2;
        }
        else{
            currentPlayer = player1;
        }
    }

    function getCurrentPlayer(){
        return currentPlayer;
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

    return {
        playRound,
        getCurrentPlayer
    }
}

function createPlayer(name, marker){

    return {name, marker};
}

const gameBoard = GameBoard();
const gameController = GameController();
gameController.playRound(0);
console.log(gameBoard.getBoard());
gameController.playRound(7);
console.log(gameBoard.getBoard());
gameController.playRound(1);
console.log(gameBoard.getBoard());
gameController.playRound(5);
console.log(gameBoard.getBoard());
gameController.playRound(2);
console.log(gameBoard.getBoard());
gameController.playRound(8);
console.log(gameBoard.getBoard());