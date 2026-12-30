import Coordinate from "./coordinate.js";
import Ship from "./ship.js";
import Player from "./player.js";

export default class DOMController {
  constructor() {
    this.self = new Player("human");
    this.rival = new Player("computer");

    this.activePlayer = this.self;

    this.defender = this.rival;

    this.gameOver = false;
    this.computerAttacking = false;
  }

  gameSetup() {
    this.populateBoard(this.self);
    this.populateBoard(this.rival);

    this.renderBoard(document.querySelector(".battlefield-self"));
    this.renderBoard(document.querySelector(".battlefield-rival"));

    this.renderShips(this.self, document.querySelector(".battlefield-self"));

    const status = document.querySelector(".game-status");
    if (status) {
      status.textContent = "Your turn";
    }

    this.addListenerToRival(document.querySelector(".battlefield-rival"));
  }

  // renderBoard renders the board cells (displays properly)
  renderBoard(container) {
    // add cells to DOM board container
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const cell = document.createElement("div");
        cell.classList.add("battlefield-cell");
        cell.dataset.x = row;
        cell.dataset.y = col;

        container.append(cell);
      }
    }
  }

  addListenerToRival(container) {
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        const cell = container.querySelector(
          `.battlefield-cell[data-x="${i}"][data-y="${j}"]`,
        );

        cell.addEventListener("click", () => {
          this.handleCellClick(
            new Coordinate(Number(cell.dataset.x), Number(cell.dataset.y)),
            cell,
          );
        });
      }
    }
  }

  handleCellClick(coord, cell) {
    if (
      this.gameOver ||
      this.computerAttacking ||
      this.activePlayer !== this.self
    ) {
      return;
    }

    const result = this.rival.playerBoard.receiveAttack(coord);
    if (result === null) return;

    cell.style.background = result ? "#ef4444" : "#dbeafe";

    if (this.checkWinner(this.rival)) {
      this.endGame(this.self);
      return;
    }

    if (result === true) {
      const status = document.querySelector(".game-status");
      if (status) {
        status.textContent = "Hit! Attack again.";
        return;
      }
    }

    this.changePlayerTurn(this.self);
    this.computerAttacking = true;

    const status = document.querySelector(".game-status");
    if (status) status.textContent = "Computer is attacking...";

    window.setTimeout(() => this.computerAttack(), 750);
  }

  computerAttack() {
    if (this.gameOver) return;

    let coord;
    let result;

    do {
      coord = this.generateRandomCoordinate();
      result = this.self.playerBoard.receiveAttack(coord);
    } while (result === null);

    const selfBoard = document.querySelector(".battlefield-self");
    const cell = selfBoard?.querySelector(
      `.battlefield-cell[data-x="${coord.x}"][data-y="${coord.y}"]`,
    );

    if (cell) {
      cell.style.background = result ? "#ef4444" : "#dbeafe";
    }

    // check for winner after computer attack
    if (this.checkWinner(this.self)) {
      this.endGame(this.rival);
      return;
    }

    if (result === true) {
      const status = document.querySelector(".game-status");
      if (status) {
        status.textContent = "Computer hit! Attacking again...";
      }
      window.setTimeout(() => this.computerAttack(), 750);
    }

    this.changePlayerTurn(this.rival);
    this.computerAttacking = false;

    const status = document.querySelector(".game-status");
    if (status) {
      status.textContent = "Your turn";
    }
  }

  generateRandomCoordinate() {
    const x = Math.floor(Math.random() * 10);
    const y = Math.floor(Math.random() * 10);

    return new Coordinate(x, y);
  }

  checkWinner(player) {
    return player.playerBoard.allShipsSunk();
  }

  endGame(winner) {
    this.gameOver = true;
    this.computerAttacking = false;

    const status = document.querySelector(".game-status");
    if (status) {
      status.textContent = `${winner.type === "human" ? "You win!" : "Computer wins!"}`;
    }
  }

  generateRandomDirection() {
    const randomBin = Math.floor(Math.random() * 2);
    return randomBin === 0 ? "h" : "v";
  }

  populateBoard(player) {
    const ships = [
      new Ship(5),
      new Ship(4),
      new Ship(3),
      new Ship(3),
      new Ship(2),
    ];

    ships.forEach((ship) => {
      let isPlaced = false;

      while (!isPlaced) {
        const randomCoord = this.generateRandomCoordinate();
        const randomDir = Math.random() < 0.5 ? "h" : "v";

        isPlaced = player.playerBoard.placeShip(ship, randomCoord, randomDir);
      }
    });
  }

  renderShips(player, container) {
    const board = player.getBoard();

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

  changePlayerTurn(player) {
    this.activePlayer = player.type == "human" ? this.rival : this.self;
    this.defender = this.activePlayer.type == "human" ? this.rival : this.self;
  }
}
