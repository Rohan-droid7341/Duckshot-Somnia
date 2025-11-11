import PhaserGame from './PhaserGame'; // Make sure the path is correct

/**
 * The main application component. It renders the game title and the PhaserGame component.
 */
function App() {
  return (
    <div id="app" style={{ textAlign: 'center' }}>
      {/* <h1>Duck Shooter</h1>
      <p>Click the start button inside the game window.</p> */}
      
      {/* This component will render the Phaser game canvas */}
      <PhaserGame />
    </div>
  );
}

export default App;