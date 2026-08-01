import Player from "./player.js";
import Gameboard, { Coordinate } from "./gameboard.js";
import Ship from "./ship.js";

export default class GameController {
  constructor() {
    // create Players
    this.user = new Player(new Gameboard(), "user");
    this.system = new Player(new Gameboard(), "system");

    this.activePlayer = this.user;

    this.winner = null;
    this.gameOver = false;
  }

  setUpGame() {
    this.placeShips(this.user);
    this.placeShips(this.system);
  }

  placeShips(player) {
    const Carrier = new Ship(5);
    const Battleship = new Ship(4);
    const Cruiser = new Ship(3);
    const Submarine = new Ship(3);
    const PatrolBoat = new Ship(2);

    // place ships on user gameboard
    player.playerBoard.placeShip(Carrier, new Coordinate(1, 1), "h");
    player.playerBoard.placeShip(Battleship, new Coordinate(4, 1), "v");
    player.playerBoard.placeShip(Cruiser, new Coordinate(4, 4), "h");
    player.playerBoard.placeShip(Submarine, new Coordinate(2, 8), "v");
    player.playerBoard.placeShip(PatrolBoat, new Coordinate(8, 6), "h");
  }

  attack(coord) {
    const defender = this.activePlayer === this.user ? this.system : this.user;

    defender.playerBoard.receiveAttack(coord);

    // if (defender.playerBoard.receiveAttack(coord)) {
    //   if (!this.checkWinner(defender)) {
    //     this.toggleTurn();
    //     console.log("no winner, changing the player");
    //   } else {
    //     this.gameOver = true;
    //     console.log("game over");

    //     return this.winner;
    //   }
    // }
  }

  checkWinner(defender) {
    if (defender.playerBoard.allShipsSunk() === true) {
      this.winner = this.activePlayer;
      return true;
    } else {
      return false;
    }
  }

  toggleTurn() {
    this.activePlayer =
      this.activePlayer === this.user ? this.system : this.user;
    return this.activePlayer;
  }

  // rough implementation idea
  handleCellClick(cell, coord, boardElement) {
    cell.addEventListener("click", () => {
      if (this.activePlayer == this.user) {
        if (this.system.playerBoard.isLegalMove(coord)) {
          this.system.playerBoard.receiveAttack(coord);
          return true;

          if (this.checkWinner(this.activePlayer)) {
            return (this.winner = this.activePlayer);
          } else {
            this.toggleTurn();
          }
        }
      }
    });
  }
}
