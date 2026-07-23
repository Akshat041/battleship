import GameController from "./gameController.js";

export default class DOMController {
  constructor() {
    this.currentPlayerH1 = document.querySelector(".current_player");
    this.playerBoardDiv = document.getElementById("player_board");
    this.computerBoardDiv = document.getElementById("computer_board");
    this.winnerH1 = document.querySelector(".winner");

    this.game = new GameController();
    this.game.setUpGame();
  }

  init() {
    this.renderBoard(this.playerBoardDiv);
    this.renderBoard(this.computerBoardDiv);
  }

  render() {
    const userBoard = this.game.user.playerBoard.getBoard();
    const systemBoard = this.game.system.playerBoard.getBoard();

    this.renderShips(userBoard, this.playerBoardDiv);
    this.renderShips(systemBoard, this.computerBoardDiv);
  }

  renderBoard(boardElement) {
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.x = row;
        cell.dataset.y = col;

        cell.addEventListener("click", () => {
          cell.style.background = "red";
          console.log(cell.dataset.x, cell.dataset.y);
        });

        boardElement.append(cell);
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
