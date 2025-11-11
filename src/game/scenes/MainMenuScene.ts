import Phaser from 'phaser';

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  create() {
    // Add background
    const background = this.add.image(0, 0, 'background').setOrigin(0, 0).setScale(2.1);;
    const { width, height } = this.sys.game.canvas;
    background.displayWidth = width;
    background.displayHeight = height;

    // Add title
    this.add
      .text(width / 2, height / 2 - 100, 'Duck Shooter', {
        fontSize: '64px',
        color: '#000000',
      })
      .setOrigin(0.5);

    // Add start button
    const startButton = this.add
      .text(width / 2, height / 2, 'Start Game', {
        fontSize: '32px',
        color: '#ffffff',
        backgroundColor: '#000000',
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    startButton.on('pointerdown', () => {
      this.scene.start('GameScene');
    });
  }
}