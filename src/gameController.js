import Player from "./player.js";
import Gameboard, { Coordinate } from "./gameboard.js";
import Ship from "./ship.js";

export default class GameController {
  constructor() {
    // create Players
    this.user = new Player(new Gameboard(), "user");
    this.system = new Player(new Gameboard(), "system");

    this.activePlayer = this.user;

    // ships
    this.Carrier = new Ship(5);
    this.Battleship = new Ship(4);
    this.Cruiser = new Ship(3);
    this.Submarine = new Ship(3);
    this.PatrolBoat = new Ship(2);
  }

  setUpGame() {
    this.placeShipsUser();
    this.placeShipsSystem();
  }

  placeShipsUser() {
    // place ships on user gameboard
    this.user.playerBoard.placeShip(this.Carrier, new Coordinate(1, 1), "h");
    this.user.playerBoard.placeShip(this.Battleship, new Coordinate(4, 1), "v");
    this.user.playerBoard.placeShip(this.Cruiser, new Coordinate(4, 4), "h");
    this.user.playerBoard.placeShip(this.Submarine, new Coordinate(2, 8), "v");
    this.user.playerBoard.placeShip(this.PatrolBoat, new Coordinate(8, 6), "h");
  }

  placeShipsSystem() {
    // place ships on system gameboard
    this.system.playerBoard.placeShip(this.Carrier, new Coordinate(8, 5), "h");
    this.system.playerBoard.placeShip(
      this.Battleship,
      new Coordinate(5, 2),
      "v",
    );
    this.system.playerBoard.placeShip(this.Cruiser, new Coordinate(3, 4), "h");
    this.system.playerBoard.placeShip(
      this.Submarine,
      new Coordinate(3, 8),
      "v",
    );
    this.system.playerBoard.placeShip(
      this.PatrolBoat,
      new Coordinate(1, 1),
      "v",
    );
  }

  attack(coord) {
    const defender = this.activePlayer === this.user ? this.system : this.user;

    return defender.playerBoard.receiveAttack(coord);
  }

  toggleTurn() {
    this.activePlayer =
      this.activePlayer === this.user ? this.system : this.user;
    return this.activePlayer;
  }
}
