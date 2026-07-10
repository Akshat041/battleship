import Player from "../src/player.js";
import gameboard from "../src/gameboard.js";

const player = new Player(new gameboard());

test("should create a player with a gameboard", () => {
  expect(player.gameboard).toBeDefined();
});
