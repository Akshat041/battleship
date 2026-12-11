import Player from "../src/player.js";

const player = new Player("human");

test("should create a player with a gameboard", () => {
  expect(player.playerBoard).toBeDefined();
});
