import { Ship } from "./battleship";

const Carrier = new Ship(5, 2, false);

test("checking ship length", () => {
  expect(Carrier.length).toBe(5);
});

test("checking ship is sunk or not initially", () => {
  expect(Carrier.isSunk()).toBe(false);
});

Carrier.hit(); // 3
Carrier.hit(); // 4

test("checking ship's hit count after it has been hit", () => {
  expect(Carrier.hit()).toBe(5);
});

test("checking ship is sunk or not after been hit its length", () => {
  expect(Carrier.isSunk()).toBe(true);
});
