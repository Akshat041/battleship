import Gameboard from "./gameboard.js";

export default class Player {
  constructor(type) {
    this.type = type;
    this.playerBoard = new Gameboard();
  }

  getBoard() {
    // gets board of the current player (2d array of size 10 filled with null initially)
    return this.playerBoard.board;
  }
}
