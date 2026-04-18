import { Ship } from "./battleship";
import { Gameboard } from "./battleship";

test("checking whether a ship sinks after its been hit with size of its length", () => {
  const Carrier = new Ship(5, 0, false);
  Carrier.hit(); //1
  Carrier.hit(); //2
  Carrier.hit(); //3
  Carrier.hit(); //4
  Carrier.hit(); //5
  expect(Carrier.isSunk()).toBe(true);
});

test("checking placed ship's end coordinate value", () => {
  const gb = new Gameboard();
  expect(gb.placeShip(1, 1, 2, "h")).toBe(true);
});
