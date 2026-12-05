import Coordinate from "./coordinate.js";
import Ship from "./ship.js";
import Player from "./player.js";

export default class DOMController {
  gameSetup() {
    const self = new Player("human");
    const rival = new Player("computer");

    this.populateGameboard(self);
    this.populateGameboard(rival);

    this.renderBoard(document.querySelector(".battlefield-self"));
    this.renderBoard(document.querySelector(".battlefield-rival"));

    this.renderShips(self, document.querySelector(".battlefield-self"));
  }

  populateGameboard(player) {
    const Carrier = new Ship(5);
    const Battleship = new Ship(4);
    const Cruiser = new Ship(3);
    const Submarine = new Ship(3);
    const PatrolBoat = new Ship(2);

    // place ships on gameboard with predetermined coordinates for now
    player.playerBoard.placeShip(Carrier, new Coordinate(1, 1), "h");
    player.playerBoard.placeShip(Battleship, new Coordinate(4, 1), "v");
    player.playerBoard.placeShip(Cruiser, new Coordinate(4, 4), "h");
    player.playerBoard.placeShip(Submarine, new Coordinate(2, 8), "v");
    player.playerBoard.placeShip(PatrolBoat, new Coordinate(8, 6), "h");
  }

  // renderBoards the board cells (displays properly)
  renderBoard(container) {
    // add cells to DOM board container
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const cell = document.createElement("div");
        cell.classList.add("battlefield-cell");
        cell.dataset.x = row;
        cell.dataset.y = col;

        container.append(cell);

        //   cell.addEventListener("click", () => {
        //     if (
        //       this.game.handleCellClick(
        //         new Coordinate(Number(cell.dataset.x), Number(cell.dataset.y)),
        //         container.id,
        //       ) === true
        //     ) {
        //       const el = container.querySelector(
        //         `[data-x = '${cell.dataset.x}'][data-y = '${cell.dataset.y}']`,
        //       );

        //       el.style.background = "red";
        //     }
        //   });
      }
    }
  }

  renderShips(player, container) {
    const board = player.getBoard();
    console.table(board);

    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board.length; j++) {
        if (board[i][j]) {
          const cellBusy = container.querySelector(
            `.battlefield-cell[data-x="${i}"][data-y="${j}"]`,
          );
          if (cellBusy) {
            cellBusy.classList.add("ship");
          }
        }
      }
    }
  }
}
