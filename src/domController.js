import { Coordinate } from "./gameboard.js";
import GameController from "./gameController.js";

export default class DOMController {
  constructor() {
    this.playerBoardDiv = document.getElementById("player_board");
    this.computerBoardDiv = document.getElementById("computer_board");
  }

  init() {
    this.game = new GameController();

    this.addCellsToBoard(this.playerBoardDiv);
    this.addCellsToBoard(this.computerBoardDiv);

    // this.game.placeShipsOnBothBoards();
    this.render();
  }

  render() {
    const userBoard = this.game.user.playerBoard.getBoard();
    const systemBoard = this.game.system.playerBoard.getBoard();

    this.renderShips(userBoard, this.playerBoardDiv);
    this.renderShips(systemBoard, this.computerBoardDiv);
  }

  addCellsToBoard(boardElement) {
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.x = row;
        cell.dataset.y = col;

        boardElement.append(cell);

        cell.addEventListener("click", () => {
          if (
            this.game.handleCellClick(
              new Coordinate(Number(cell.dataset.x), Number(cell.dataset.y)),
              boardElement.id,
            ) === true
          ) {
            const el = boardElement.querySelector(
              `[data-x = '${cell.dataset.x}'][data-y = '${cell.dataset.y}']`,
            );

            el.style.background = "red";
          }
        });
      }
    }
  }

  renderShips(board, container) {
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board.length; j++) {
        if (board[i][j]) {
          const cell = container.querySelector(
            `.cell[data-x="${i}"][data-y="${j}"]`,
          );
          if (cell) {
            cell.classList.add("ship");
          }
        }
      }
    }
  }
}
