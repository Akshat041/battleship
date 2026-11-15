export default class Gameboard {
  constructor(board) {
    this.board = Array.from({ length: 10 }, () => Array(10).fill(null));
    this.hitShots = [];
    this.missedShots = [];
    this.ships = [];
  }

  placeShip(ship, coord, dir) {
    const shipLen = ship.length;
    const x = coord.x;
    const y = coord.y;

    if (dir == "h") {
      if (!this.isShipOutOfBoard(y, shipLen)) {
        for (let j = y; j < y + shipLen; j++) {
          this.board[x][j] = ship;
        }
        this.ships.push(ship);
      }
    } else if (dir == "v") {
      if (!this.isShipOutOfBoard(x, shipLen))
        for (let i = coord.x; i < coord.x + shipLen; i++) {
          this.board[i][y] = ship;
        }
      this.ships.push(ship);
    } else {
      return;
    }
  }

  isShipOutOfBoard(startCoord, shipLength) {
    if (startCoord + shipLength > 9) {
      return true;
    } else return false;
  }

  receiveAttack(coord) {
    if (!this.isDuplicateMiss(coord)) {
      const ship = this.board[coord.x][coord.y];
      if (ship) {
        ship.hit();
        this.hitShots.push(coord);
        return true;
      } else {
        this.missedShots.push(coord);
        return false;
      }
    }
  }

  allShipsSunk() {
    return this.ships.every((ship) => ship.isSunk());
  }

  isDuplicateMiss(coord) {
    return this.missedShots.some(
      (miss) => miss.x === coord.x && miss.y === coord.y,
    );
  }

  // getBoard() {
  //   return this.board;
  // }

  // isSameCoord(a, b) {
  //   return a && b && a.x === b.x && a.y === b.y;
  // }

  // isLegalMove(coord) {
  //   if (!coord || !this.isValidCoord(coord)) {
  //     return false;
  //   }

  //   const alreadyAttempted =
  //     this.missedShots.some((shot) => this.isSameCoord(shot, coord)) ||
  //     this.hitShots.some((shot) => this.isSameCoord(shot, coord));

  //   return !alreadyAttempted;
  // }

  // canPlaceShip(ship, coord, dir) {
  //   if (dir == "h") {
  //     const i = coord.x;
  //     for (let j = coord.y; j < coord.y + ship.length; j++) {
  //       if (!this.isValidCoord(new Coordinate(i, j))) return false;
  //       if (this.board[i][j]) return false;
  //     }
  //     return true;
  //   } else if (dir == "v") {
  //     const j = coord.y;
  //     for (let i = coord.x; i < coord.x + ship.length; i++) {
  //       if (!this.isValidCoord(new Coordinate(i, j))) return false;
  //       if (this.board[i][j]) return false;
  //     }
  //     return true;
  //   }
  //   return false;
  // }

  // checks only for bounds
  // isValidCoord(coord) {
  //   if (coord.x < 0 || coord.x > 9 || coord.y < 0 || coord.y > 9) {
  //     return false;
  //   } else {
  //     return true;
  //   }
  // }
}
