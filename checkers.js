
// shortcut to the board div
// this is the place where the pieses will be shown in the board 
let arrPieces = [
    // null means no piece, "dark" means a dark piece, "light" means a light piece
[null, "dark", null, "dark", null, "dark", null, "dark"],
["dark", null, "dark", null, "dark", null, "dark", null],
[null, "dark", null, "dark", null, "dark", null, "dark"],
[null, null, null, null, null, null, null, null],
[null, null, null, null, null, null, null, null],
[null, "light", null, "light", null, "light", null, "light"],
["light", null, "light", null, "light", null, "light", null],
[null, "light", null, "light", null, "light", null, "light"]
];
// this the board div where the squares will be created
let board = document.getElementById("board");
// outer loop creates the rows
for (let i = 0; i < 8; i++) {

    // inner loop creates the columns
    for (let j = 0; j < 8; j++) {

        // create one square
        let checkerSquare = document.createElement("div");

        checkerSquare.classList.add("checkerSquare");
checkerSquare.setAttribute("id", "square" + i + j);

        // alternate square colors
        if ((i + j) % 2 == 0) {
// this is the class that is connected to the css file that changes the color of the square
            checkerSquare.classList.add("checkerSquareBGalt");

        }
    else {
// this is the othet color i use for the other squares
            checkerSquare.style.backgroundColor = "blue";

        }


        // add the square to the board
        board.appendChild(checkerSquare);
if (arrPieces[i][j] !=null){
    createPice("piece"+i+j, "checkerpiece-"+ arrPieces[i][j], checkerSquare);



}
}
}
// this is the function that creates the pieces and adds them to the board

function createPice(pieceId, pieceClass, targetSquare) {
    let divpiece = document.createElement("div");
    divpiece.setAttribute("id", pieceId);
    divpiece.classList.add(pieceClass);
    divpiece.classList.add("checkerpiece");
    targetSquare.appendChild(divpiece);
}