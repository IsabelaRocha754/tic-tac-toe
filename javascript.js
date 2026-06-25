console.log("working");

function GameBoard(){
    let board = ["", "", "", "", "", "", "", "", ""];

    function PlayRound(player){
        const index = parseInt(prompt("where do you want to play? "));

        if (board[index] === ""){
            board[index] = player.marker;
        }
        console.log(board);
    }
    PlayRound(player1);
}

function Player(name, marker){
    this.name = name;
    this.marker = marker;

    console.log(`this ${name} chose this marker ${marker}`);
}

const name = prompt("name: ");
const marker = prompt("marker: ");
const player1 = new Player(name, marker);

GameBoard();

console.log(player1);