import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  preload() {
    this.load.image("sky", "assets/backgrounds/sky.png");
  }

  create() {
    // Display the background
    this.add.image(400, 300, "sky").setDisplaySize(800, 600);

    // Game title
    this.add
      .text(400, 60, "My Little Dream World", {
        fontSize: "32px",
        color: "#ffffff",
        fontStyle: "bold",
      })
      .setOrigin(0.5);
  }
}
