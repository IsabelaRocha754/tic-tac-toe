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
    const name1 = 'bob';
    const marker1 = 'x';
    const player1 = createPlayer(name1, marker1);

    const name2 = 'stuart';
    const marker2 = 'o';
    const player2 = createPlayer(name2, marker2);

    let currentPlayer = player1;

    function playRound(index){
        GameBoard.placeMarker(index, currentPlayer.marker);
    }
    
    function switchPlayer(){
        if (currentPlayer == player1){
            currentPlayer = player2;
        }
        else{
            currentPlayer = player1;
        }
    }
}

function createPlayer(name, marker){

    return {name, marker};
}

const gameBoard = GameBoard();
console.log(gameBoard.getBoard());
gameBoard.placeMarker(0, 'X');
console.log(gameBoard.getBoard());
