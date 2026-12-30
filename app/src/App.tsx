import { useEffect, useState } from "react";
import { GameState } from "./engine/gameState";
import { BoardDisplay, CompactBoardDisplay } from "./widgets/BoardDisplay";

import { TopPlayerDisplay } from "./widgets/playerStateWidgets/Top";
import { RightPlayerDisplay } from "./widgets/playerStateWidgets/Right";
import { LeftPlayerDisplay } from "./widgets/playerStateWidgets/Left";
import { MainPlayerDisplay } from "./widgets/playerStateWidgets/Main";

function App() {
  const [gameState, setGameState] = useState<GameState>(new GameState());
  const [isLoading, setIsLoading] = useState(true);

  const [bottomPlayerIndex, setBottomPlayerIndex] = useState<number>(0);

  useEffect(() => {
    try {
      GameState.LoadCardsFromMemory().then((val) => {
        (setGameState(val), setIsLoading(false));
      });
    } catch (e) {
      // setError(e instanceof Error ? e.message : String(e));
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) return <p>Loading cards…</p>;
  return (
    <>
    
      <CompactBoardDisplay state={gameState} />
      <TopPlayerDisplay
        gameState={gameState}
        bottomPlayerIndex={bottomPlayerIndex}
      />
      <RightPlayerDisplay
        gameState={gameState}
        bottomPlayerIndex={bottomPlayerIndex}
      />
      <LeftPlayerDisplay
        gameState={gameState}
        bottomPlayerIndex={bottomPlayerIndex}
      />
      <MainPlayerDisplay
        gameState={gameState}
        bottomPlayerIndex={bottomPlayerIndex}
      />
    </>
  );
}

export default App;
