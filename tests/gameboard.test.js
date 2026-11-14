import Gameboard, { Coordinate } from "../src/gameboard.js";
import Ship from "../src/ship.js";

test("Ship receives attack when ship is under the board", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);
  // const coord = new Coordinate(0, 0);

  const attackCoord = { x: 0, y: 2 };

  gb.placeShip(ship, { x: 0, y: 0 }, "h");

  expect(gb.receiveAttack(attackCoord)).toBe(true);
});

test("Ship should not receive attack when ship is out of the board", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);

  const attackCoord = { x: 0, y: 9 };

  gb.placeShip(ship, { x: 0, y: 9 }, "h");

  expect(gb.receiveAttack(attackCoord)).toBe(false);
});

test("check if all ships are sunk", () => {
  const gb = new Gameboard();
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);

  const coord1 = { x: 0, y: 0 };
  const coord2 = { x: 1, y: 0 };

  // placing the ships
  gb.placeShip(ship1, coord1, "h");
  gb.placeShip(ship2, coord2, "h");

  // sink ship1
  gb.receiveAttack({ x: 0, y: 0 });
  gb.receiveAttack({ x: 0, y: 1 });

  // sink ship2
  gb.receiveAttack({ x: 1, y: 0 });
  gb.receiveAttack({ x: 1, y: 1 });
  gb.receiveAttack({ x: 1, y: 2 });

  expect(gb.allShipsSunk()).toBe(true);
});

it("should check if not all ships are sunk", () => {
  const gb = new Gameboard();
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);

  const coord1 = { x: 0, y: 0 };
  const coord2 = { x: 1, y: 0 };

  gb.placeShip(ship1, coord1, "h");
  gb.placeShip(ship2, coord2, "h");

  // sink ship1
  gb.receiveAttack({ x: 0, y: 0 });
  gb.receiveAttack({ x: 0, y: 1 });

  // hit ship2 but not sink
  gb.receiveAttack({ x: 1, y: 0 });

  expect(gb.allShipsSunk()).toBe(false);
});
