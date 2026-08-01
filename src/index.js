import Ship from "./ship.js";
import Gameboard, { Coordinate } from "./gameboard.js";
import Player from "./player.js";
import GameController from "./gameController.js";
import DOMController from "./dom.js";

const screen = new DOMController();
screen.init();

screen.render();
