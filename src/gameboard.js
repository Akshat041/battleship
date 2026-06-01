import { Ship } from "./ship";

export default class Gameboard {
  constructor() {
    this.board = [[], [], [], [], [], [], [], [], [], []];
  }

  getBoard() {
    return this.board;
  }

  // dir = "h" or "v"
  // coord = {x: 9, y: 9}
  placeShip(ship, coord, dir) {
    if (this.isValidCoord(coord)) {
      // for horizontal placement
      if (dir == "h") {
        for (let j = coord.y; j < coord.y + ship.length; j++) {
          if (this.isValidCoord(new Coordinate(coord.x, j))) {
            // [9][9], [9][10] -> return false
            this.board[coord.x][j] = ship;
          } else {
            return false;
          }
        }
        return true;
      }

      // for vertical placement
      if (dir == "v") {
        for (let i = coord.x; i < coord.x + ship.length; i++) {
          if (this.isValidCoord(new Coordinate(i, coord.y))) {
            this.board[i][coord.y] = ship;
          } else {
            return false;
          }
        }

        return true;
      }
    } else {
      return false;
    }
  }

  isValidCoord(coord) {
    if (coord.x < 0 || coord.x > 9 || coord.y < 0 || coord.y > 9) {
      return false;
    } else {
      return true;
    }
  }

  receiveAttack() {}

  allShipsSunk() {}
}

class Coordinate {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  getCoord() {
    return { x: this.x, y: this.y };
  }
}

export { Coordinate };
