import Ship from "../src/ship.js";

// hit test cases
test("hit count increases by 1 on hit", () => {
  const Carrier = new Ship(5, 0, false);
  expect(Carrier.hit()).toBe(1);
});

test("hitting past the length throws an error", () => {
  const boat = new Ship(2);
  boat.hit(); // 1
  boat.hit(); // 2

  expect(() => boat.hit()).toThrow("Exceeded length of the ship!");
});

// sink test cases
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

  expect(() => submarine.hit()).toThrow("Exceeded length of the ship!");
  expect(submarine.isSunk()).toBe(true);
});
