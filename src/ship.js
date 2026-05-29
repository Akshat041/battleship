class Ship {
  constructor(length, hitCount = 0, sunk = false) {
    this.length = length;
    this.hitCount = hitCount;
    this.sunk = sunk;
  }

  hit() {
    return (this.hitCount += 1);
  }

  isSunk() {
    if (this.length == this.hitCount) {
      this.sunk = true;
      return this.sunk;
    } else {
      this.sunk = false;
      return this.sunk;
    }
  }
}

class Gameboard {
  constructor(board) {
    this.board = [
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null, null],
    ];
  }

  placeShip(i, j, length, dir) {
    x = i;
    y = j;

    if (dir == "h") {
      while (y <= length) {
        this.board[x][y] = true;
        y++;
      }
      // return the ship's end coordinate value(that must be true if placed correctly)
      return this.board[x][length];
    } else if (dir == "v") {
      while (x <= length) {
        this.board[x][y] = true;
        x++;
      }
      // return the ship's end coordinate value(that must be true if placed correctly)
      return this.board[length][y];
    }
  }
  receiveAttack(x, y) {}
}

export { Ship, Gameboard };

// carrier = (5);
// battleship = (4);
// destroyer = (3);
// submarine = (3);
// patrolBoat = (2);
