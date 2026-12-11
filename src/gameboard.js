export default class Gameboard {
  constructor() {
    this.board = Array.from({ length: 10 }, () => Array(10).fill(null));
    this.hitShots = [];
    this.missedShots = [];
    this.ships = [];
  }

  placeShip(ship, coord, dir) {
    const shipLength = ship?.length;
    const { x, y } = coord;

    if (
      !Number.isInteger(shipLength) ||
      shipLength < 1 ||
      shipLength > this.board.length
    ) {
      return false;
    }
    if (!Number.isInteger(x) || !Number.isInteger(y)) return false;
    if (dir !== "h" && dir !== "v") return false;

    const endX = dir === "v" ? x + shipLength - 1 : x;
    const endY = dir === "h" ? y + shipLength - 1 : y;

    if (
      !Number.isInteger(endX) ||
      !Number.isInteger(endY) ||
      x < 0 ||
      y < 0 ||
      endX >= this.board.length ||
      endY >= this.board.length
    ) {
      return false;
    }

    for (let i = x; i <= endX; i++) {
      for (let j = y; j <= endY; j++) {
        if (this.board[i][j] !== null) return false;
      }
    }

    for (let i = x; i <= endX; i++) {
      for (let j = y; j <= endY; j++) {
        this.board[i][j] = ship;
      }
    }

    this.ships.push(ship);
    return true;
  }

  isShipOutOfBoard(startCoord, shipLength) {
    return (
      !Number.isInteger(startCoord) ||
      !Number.isInteger(shipLength) ||
      startCoord < 0 ||
      shipLength < 1 ||
      startCoord + shipLength > this.board.length
    );
  }

  receiveAttack(coord) {
    const { x, y } = coord;

    // check for boundaries
    if (x < 0 || y < 0 || x >= this.board.length || y >= this.board.length) {
      return null;
    }

    // check for duplicate attacks
    if (this.isDuplicateMiss(coord) || this.isDuplicateHit(coord)) {
      return null;
    }

    const ship = this.board[x][y];
    if (ship) {
      ship.hit();
      this.hitShots.push(coord);
      return true;
    } else {
      this.missedShots.push(coord);
      return false;
    }
  }

  allShipsSunk() {
    return this.ships.length > 0 && this.ships.every((ship) => ship.isSunk());
  }

  isDuplicateMiss(coord) {
    return this.missedShots.some(
      (miss) => miss.x === coord.x && miss.y === coord.y,
    );
  }

  isDuplicateHit(coord) {
    return this.hitShots.some((hit) => hit.x === coord.x && hit.y === coord.y);
  }
}
