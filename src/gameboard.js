export default class Gameboard {
  constructor() {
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
}
