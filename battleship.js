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

export { Ship };
