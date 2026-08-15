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

  placeShipsOnBothBoards() {
    this.placeShips(this.user);
    this.placeShips(this.system);
  }

  // initially at pre-determined coordinates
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

  handleCellClick(coord, boardID) {
    const currentPlayer = this.activePlayer;
    console.log("current player: ", currentPlayer.type);

    if (currentPlayer.type === "user" && boardID !== "computer_board") {
      console.log("click on the computer board");
      return false;
    } else if (currentPlayer.type === "system" && boardID !== "player_board") {
      console.log("click on the user board");
      return false;
    } else {
      this.attack(coord);
      console.log(`Clicked at ${coord.x} ${coord.y} on ${boardID}`);

      this.toggleTurn();

      // attack successful
      return true;
    }
  }
}
