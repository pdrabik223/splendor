import { useEffect, useState } from "react";
import { GameState } from "./engine/gameState";
import { BoardDisplay } from "./widgets/BoardDisplay";

import { AppBar } from "./widgets/AppBar";
import { TopPlayerDisplay } from "./widgets/playerStateWidgets/Top";
import { RightPlayerDisplay } from "./widgets/playerStateWidgets/Right";
import { LeftPlayerDisplay } from "./widgets/playerStateWidgets/Left";
import { MainPlayerDisplay } from "./widgets/playerStateWidgets/Main";

function App() {
  const [gameState, setGameState] = useState<GameState>(new GameState());
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [bottomPlayerIndex, setBottomPlayerIndex] = useState<number>(0);

  useEffect(() => {
    try {
      GameState.LoadCardsFromMemory().then((val) => {
        (setGameState(val), setIsLoading(false));
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (error != null) return <p>Unable to load cards: {error}</p>;
  if (isLoading) return <p>Loading cards…</p>;

  return (
    <>
      <main
        style={{
          position: "fixed",
          inset: 0,
          boxSizing: "border-box",
          display: "grid",
          gridTemplateAreas: `"appbar appbar appbar"
        ". top ."
        "left board right"
        ". bottom ."`,
          gridTemplateColumns:
            "minmax(64px, 1fr) minmax(0, 6fr) minmax(64px, 1fr)",
          gridTemplateRows:
            "56px minmax(72px, 1fr) minmax(0, 5fr) minmax(120px, 1.4fr)",
          gap: "8px",
          overflow: "hidden",
          backgroundColor: "azure",
        }}
      >
        <AppBar />
        <BoardDisplay state={gameState} />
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
      </main>
    </>
  );
}

export default App;
