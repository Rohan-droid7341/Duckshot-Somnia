import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // Show a loading message
    const loadingText = this.add.text(20, 20, 'Loading...', {
      fontSize: '24px',
      color: '#ffffff',
    });

    // Load assets
    this.load.image('background', 'assets/background.jpg');
    this.load.image('duck', 'assets/duck.png');
    this.load.image('crosshair', 'assets/crosshair.jpg');

    // Listen for the complete event
    this.load.on('complete', () => {
      loadingText.destroy();
      this.scene.start('MainMenuScene');
    });
  }
}