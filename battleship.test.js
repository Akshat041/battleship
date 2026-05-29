import { Ship } from "./battleship";
import { Gameboard } from "./battleship";

test("hit count increases by 1 on hit", () => {
  const Carrier = new Ship(5, 0, false);
  expect(Carrier.hit()).toBe(1);
});

test("ship sinks when the ship is hit the length", () => {
  const patrolBoat = new Ship(2);
  patrolBoat.hit(); //1 hit count
  patrolBoat.hit(); //2 hit count

  expect(patrolBoat.isSunk()).toBe(true);
});

// test("checking placed ship's end coordinate value", () => {
//   const gb = new Gameboard();
//   expect(gb.placeShip(1, 1, 2, "h")).toBe(true);
// });
