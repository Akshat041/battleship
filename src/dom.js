export default class DOMController {
  constructor() {
    this.currentPlayerH1 = document.querySelector(".current_player");
    this.playerBoardDiv = document.getElementById("player_board");
    this.computerBoardDiv = document.getElementById("computer_board");
    this.winnerH1 = document.querySelector(".winner");
  }

  init() {
    this.renderBoard(this.playerBoardDiv);
    this.renderBoard(this.computerBoardDiv);
  }

  renderBoard(boardElement) {
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        boardElement.append(cell);
      }
    }
  }
}
