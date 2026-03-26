class Ship {
  constructor(length, hitCount, sunk) {
    this.length = length;
    this.hitCount = hitCount;
    this.sunk = sunk;
  }

  hit() {
    return (this.hitCount += 1);
  }

  isSunk() {
    if (this.length == this.hitCount) {
      return (this.sunk = true);
    } else {
      return (this.sunk = false);
    }
  }
}

class Gameboard {
  carrier = new Ship(5);
  battleship = new Ship(4);
  destroyer = new Ship(3);
  submarine = new Ship(3);
  patrolBoat = new Ship(2);

  receiveAttack(coord) {
    // coord -> [4, B]
  }
}

export { Ship, Gameboard };
