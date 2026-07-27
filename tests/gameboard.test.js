import Gameboard, { Coordinate } from "../src/gameboard.js";
import Ship from "../src/ship.js";

it("should return the coordinate object", () => {
  const coord = new Coordinate(2, 4);

  expect(coord.getCoord()).toStrictEqual({ x: 2, y: 4 });
});

it("checks validity of the coordinate", () => {
  const gb = new Gameboard();
  const coord = new Coordinate(2, 3);

  expect(gb.isValidCoord(coord)).toBe(true);
});

it("should place a ship successfully", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);
  const coord = new Coordinate(3, 3);

  expect(gb.placeShip(ship, coord, "h")).toBe(true);
});

it("should return false if placement gets out of bounds", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);
  const coord = new Coordinate(8, 8);

  expect(gb.placeShip(ship, coord, "h")).toBe(false);
});

it("should not overlap other ships", () => {
  const ship1 = new Ship(4);
  const coord1 = new Coordinate(3, 3);

  const ship2 = new Ship(3);
  const coord2 = new Coordinate(3, 3);

  const gb = new Gameboard();

  gb.placeShip(ship1, coord1, "h");

  expect(gb.placeShip(ship2, coord2, "h")).toBe(false);
});

it("should hit the ship", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);
  const coord = new Coordinate(0, 0);

  const attackCoord = new Coordinate(0, 1);

  gb.placeShip(ship, coord, "h");

  expect(gb.receiveAttack(attackCoord)).toBe(true);
});

it("should miss the attack", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);
  const coord = new Coordinate(0, 0);

  const attackCoord = new Coordinate(5, 5);

  gb.placeShip(ship, coord, "h");

  expect(gb.receiveAttack(attackCoord)).toBe(false);
});

it("should record missed shots", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);
  const coord = new Coordinate(0, 0);

  const attackCoord = new Coordinate(5, 5);

  gb.placeShip(ship, coord, "h");
  gb.receiveAttack(attackCoord);

  expect(gb.missedShots).toStrictEqual([attackCoord]);
});

it("should check if all ships are sunk", () => {
  const gb = new Gameboard();
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);

  const coord1 = new Coordinate(0, 0);
  const coord2 = new Coordinate(1, 0);

  gb.placeShip(ship1, coord1, "h");
  gb.placeShip(ship2, coord2, "h");

  // sink ship1
  gb.receiveAttack(new Coordinate(0, 0));
  gb.receiveAttack(new Coordinate(0, 1));

  // sink ship2
  gb.receiveAttack(new Coordinate(1, 0));
  gb.receiveAttack(new Coordinate(1, 1));
  gb.receiveAttack(new Coordinate(1, 2));

  expect(gb.allShipsSunk()).toBe(true);
});

it("should check if not all ships are sunk", () => {
  const gb = new Gameboard();
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);

  const coord1 = new Coordinate(0, 0);
  const coord2 = new Coordinate(1, 0);

  gb.placeShip(ship1, coord1, "h");
  gb.placeShip(ship2, coord2, "h");

  // sink ship1
  gb.receiveAttack(new Coordinate(0, 0));
  gb.receiveAttack(new Coordinate(0, 1));

  // hit ship2 but not sink
  gb.receiveAttack(new Coordinate(1, 0));

  expect(gb.allShipsSunk()).toBe(false);
});

it("checks whether a move is legal or not", () => {
  const game = new Gameboard();
  const ship = new Ship(2);

  const coord = new Coordinate(1, 1);

  game.placeShip(ship, coord, "h");

  game.receiveAttack(coord);

  expect(game.isLegalMove(coord)).toBe(false);
});
