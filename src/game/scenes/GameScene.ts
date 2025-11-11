import Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  private score: number = 0;
  private scoreText!: Phaser.GameObjects.Text;
  private timer!: Phaser.Time.TimerEvent;
  private timerText!: Phaser.GameObjects.Text;
  private ducks!: Phaser.Physics.Arcade.Group;
  private crosshair!: Phaser.GameObjects.Image;

  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // Set up the background and resize it
    const background = this.add.image(0, 0, 'background').setOrigin(0, 0).setScale(2.1);
    const { width, height } = this.sys.game.canvas;
    background.displayWidth = width;
    background.displayHeight = height;

    // Create the crosshair and make it smaller
    this.crosshair = this.add.image(0, 0, 'crosshair').setDepth(1).setScale(0.1); // Scaled down
    this.input.setDefaultCursor('none');

    // Create a group for the ducks
    this.ducks = this.physics.add.group();

    // Spawn ducks periodically
    this.time.addEvent({
      delay: 1000,
      callback: this.spawnDuck,
      callbackScope: this,
      loop: true,
    });

    // Handle mouse input for shooting
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.shoot(pointer);
    });

    // Initialize score and timer
    this.score = 0;
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '32px',
      color: '#fff',
    });

    this.timerText = this.add.text(width - 150, 16, 'Time: 60', {
      fontSize: '32px',
      color: '#fff',
    });

    this.timer = this.time.addEvent({    //total time given
      delay: 30000,
      callback: this.gameOver,
      callbackScope: this,
    });
  }

  update() {
    // Update crosshair position
    this.crosshair.setPosition(
      this.input.activePointer.x,
      this.input.activePointer.y
    );

    // Update the timer text
    const remainingTime = Math.ceil(
      (this.timer.delay - this.timer.getElapsed()) / 1000
    );
    this.timerText.setText(`Time: ${remainingTime}`);
  }

  private spawnDuck() {
    const { width, height } = this.sys.game.canvas;
    const x = Phaser.Math.Between(50, width - 50);
    const y = Phaser.Math.Between(50, height - 50);
    const duck = this.ducks.create(x, y, 'duck').setScale(0.1); // Scaled down
    duck.setInteractive();

    let ddelay = 1000;
    this.time.addEvent({     // ducks dispappear delay
      delay: ddelay,
      callback: () => {
        if (duck.active) {
          duck.destroy();
          ddelay += 500; // Increase delay for next duck
        }
      },
      callbackScope: this,
    });
  }

  private shoot(pointer: Phaser.Input.Pointer) {
    this.ducks.getChildren().forEach((duck) => {
      if (
        duck instanceof Phaser.GameObjects.Sprite &&
        duck.getBounds().contains(pointer.x, pointer.y)
      ) {
        duck.destroy();
        this.score += 10;
        this.scoreText.setText(`Score: ${this.score}`);
      }
    });
  }

  private gameOver() {
    const { width, height } = this.sys.game.canvas;
    // Display game over message
    this.add
      .text(width / 2, height / 2, 'Game Over', {
        fontSize: '64px',
        color: '#ff0000',
      })
      .setOrigin(0.5);

    // Stop spawning ducks
    this.time.removeAllEvents();

    // Disable shooting
    this.input.off('pointerdown');
  }
}