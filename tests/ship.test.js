import Ship from "../src/ship.js";

describe("testing isSunk() edge cases", () => {
  test("ship sinks when it is hit exactly the length", () => {
    const patrolBoat = new Ship(2);
    patrolBoat.hit(); //1 hit count
    patrolBoat.hit(); //2 hit count

    expect(patrolBoat.isSunk()).toBe(true);
  });

  test("ship does not sink when it is hit less than the length", () => {
    const destroyer = new Ship(3);
    destroyer.hit(); //1 hit count
    destroyer.hit(); //2 hit count

    expect(destroyer.isSunk()).toBe(false);
  });

  test("ship sinks when it is hit more than the length", () => {
    const submarine = new Ship(3);
    submarine.hit(); //1 hit count
    submarine.hit(); //2 hit count
    submarine.hit(); //3 hit count
    submarine.hit(); //4 hit count

    expect(submarine.isSunk()).toBe(true);
  });
});
