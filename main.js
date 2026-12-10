console.loh("Mäng algas");

const playername = "Chuck Norris";

console.log(playerName);

let playerX = 2;
let playerY = 0;

console.log(playerName + " on asukohal x= " + playerX + " y=" + playerY);

const map = [
    "###########",
    "#..T#.....#",
    "#...#.....#",
    "#...#..T..#",
    "#...#.....#",
    "#...#...T.#",
    "###########",
]; 
const board = document.getElementById("board");
board.style.gridTemplateColumns = "repeat("+map[0].length + ", 48px)";
for (let y = 0; y < map.length; y++) {
    let row = map[y];

    for (let x = 0; x < row.length; x++) {
        let title = row[x];
        const cell = document.createElement("div");
        cell.className = "cell";
        board.appendChild(cell);
}