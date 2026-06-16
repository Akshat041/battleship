export default class Ship {
  constructor(length, hitCount = 0, sunk = false) {
    this.length = length;
    this.hitCount = hitCount;
    this.sunk = sunk;
  }

  hit() {
    if (this.hitCount < this.length) {
      return (this.hitCount += 1);
      if (this.hitCount == this.length) {
        this.sunk = true;
      }
      return this.hitCount;
    } else {
      this.sunk = true;
      throw new Error("Exceeded length of the ship!");
    }
  }

  isSunk() {
    if (this.length == this.hitCount || this.hitCount > this.length) {
      this.sunk = true;
      return this.sunk;
    } else {
      this.sunk = false;
      return this.sunk;
    }
  }
}
