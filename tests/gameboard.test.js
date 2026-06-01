import Gameboard, { Coordinate } from "../src/gameboard.js";
import { Ship } from "../src/ship.js";

it("should get the board", () => {
  const gb = new Gameboard();
  expect(gb.getBoard()).toStrictEqual([[], [], [], [], [], [], [], [], [], []]);
});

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
  const coord = new Coordinate(2, 4);

  expect(gb.placeShip(ship, coord, "h")).toBe(true);
});

it("should return false if placement is invalid", () => {
  const gb = new Gameboard();
  const ship = new Ship(4);
  const coord = new Coordinate(8, 9);

  expect(gb.placeShip(ship, coord, "v")).toBe(false);
});
