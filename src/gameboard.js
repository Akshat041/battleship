export default class Gameboard {
  constructor(board) {
    this.board = Array.from({ length: 10 }, () => Array(10).fill(null));
    this.missedShots = [];
    this.hitShots = [];
  }

  getBoard() {
    return this.board;
  }

  isLegalMove(coord) {
    if (this.missedShots.includes(coord) || this.hitShots.includes(coord)) {
      return false;
    } else {
      return true;
    }
  }

  canPlaceShip(ship, coord, dir) {
    if (dir == "h") {
      const i = coord.x;
      for (let j = coord.y; j < coord.y + ship.length; j++) {
        if (!this.isValidCoord(new Coordinate(i, j))) return false;
        if (this.board[i][j]) return false;
      }
      return true;
    } else if (dir == "v") {
      const j = coord.y;
      for (let i = coord.x; i < coord.x + ship.length; i++) {
        if (!this.isValidCoord(new Coordinate(i, j))) return false;
        if (this.board[i][j]) return false;
      }
      return true;
    }
    return false;
  }

  placeShip(ship, coord, dir) {
    if (!this.isValidCoord(coord)) {
      return false;
    }

    if (dir == "h") {
      if (!this.canPlaceShip(ship, coord, dir)) return false;
      const i = coord.x;
      for (let j = coord.y; j < coord.y + ship.length; j++) {
        this.board[i][j] = ship;
      }
      return true;
    } else if (dir == "v") {
      if (!this.canPlaceShip(ship, coord, dir)) return false;
      const j = coord.y;
      for (let i = coord.x; i < coord.x + ship.length; i++) {
        this.board[i][j] = ship;
      }
      return true;
    }
    return false;
  }

  // checks only for bounds
  isValidCoord(coord) {
    if (coord.x < 0 || coord.x > 9 || coord.y < 0 || coord.y > 9) {
      return false;
    } else {
      return true;
    }
  }

  receiveAttack(coord) {
    if (this.board[coord.x][coord.y]) {
      this.hitShots.push(coord);
      const ship = this.board[coord.x][coord.y];
      ship.hit();
      return true;
    } else {
      this.missedShots.push(coord);
      return false;
    }
  }

  allShipsSunk() {
    for (let i = 0; i < this.board.length; i++) {
      for (let j = 0; j < this.board[i].length; j++) {
        // check if there is a ship and if it is not sunk
        const ship = this.board[i][j];
        if (ship && !ship.isSunk()) {
          return false;
        }
      }
    }
    return true;
  }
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
