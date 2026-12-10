import Phaser from "phaser";
import gameScene from "./gameScenes.js";

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: "game-container",
  backgroundColor: "#ffc9e8",
  pixelArt: true,
  roundPixels: true,
  scene: [gameScene],
};

new Phaser.Game(config);
