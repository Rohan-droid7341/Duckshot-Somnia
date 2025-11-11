import React, { useEffect, useRef } from 'react';
import game from './game/main';

const PhaserGame: React.FC = () => {
  const gameContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gameContainer.current) {
      game.canvas.parentElement?.removeChild(game.canvas);
      gameContainer.current.appendChild(game.canvas);
    }
  }, []);

  return <div ref={gameContainer} />;
};

export default PhaserGame;