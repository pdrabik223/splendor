import { useEffect, useState } from "react";
import { GameState } from "./engine/gameState";
import { BoardDisplay } from "./widgets/BoardDisplay";

import {
  CardReversCostDisplay,
  PlayerVerticalGemDisplay,
} from "./widgets/CostDisplay";
import { AppBar } from "./widgets/AppBar";

const GemImageMapping = [
  { path: "7924748-smoky-quartz-3129390.jpg", color: "white", level: 1 },
];

function App() {
  const [gameState, setGameState] = useState<GameState>(new GameState());
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  if (error != null)
    return (
      <p className="card-page__message" role="alert">
        Unable to load cards: {error}
      </p>
    );
  if (isLoading)
    return (
      <p className="card-page__message" role="status">
        Loading cards…
      </p>
    );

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
        <TopPlayerDisplay gameState={gameState} />
        <RightPlayerDisplay gameState={gameState} />
        <LeftPlayerDisplay gameState={gameState} />
        <MainPlayerDisplay gameState={gameState} />
      </main>
    </>
  );
}

export default App;

const TopPlayerDisplay = ({ gameState }: { gameState: GameState }) => {
  return (
    <div
      style={{
        border: "1px solid #000",
        borderRadius: "8px",
        backgroundColor: "white",
        gridArea: "top",
        display: "flex",
      }}
    >
      <h2>Randy</h2>
      <div style={{ width: "50%", margin: "auto" }}>
        <CardReversCostDisplay
          showGold={true}
          isVertical={false}
          cost={gameState.players[0].gemBank}
          showZeroCounts={true}
        />
      </div>
    </div>
  );
};

const RightPlayerDisplay = ({ gameState }: { gameState: GameState }) => {
  return (
    <div
      style={{
        border: "1px solid #000",
        borderRadius: "8px",
        backgroundColor: "white",
        gridArea: "right",
        display: "flex",
      }}
    >
      <h2>Righty</h2>
      <div style={{ height: "50%", margin: "auto" }}>
        <CardReversCostDisplay
          showGold={true}
          isVertical={true}
          cost={gameState.players[1].gemBank}
          showZeroCounts={true}
        />
      </div>
    </div>
  );
};

const LeftPlayerDisplay = ({ gameState }: { gameState: GameState }) => {
  return (
    <div
      style={{
        marginLeft: "8px",
        border: "1px solid #000",
        borderRadius: "8px",
        backgroundColor: "white",
        gridArea: "left",
        // display: "flex",
      }}
    >
      <h2>Lefty</h2>
      <div>
        <PlayerVerticalGemDisplay
          showGold={true}
          isVertical={true}
          cost={gameState.players[2].gemBank}
          showZeroCounts={true}
        />
      </div>
    </div>
  );
};
const MainPlayerDisplay = ({ gameState }: { gameState: GameState }) => {
  return (
    <div
      style={{
        border: "1px solid #000",
        borderRadius: "8px",
        backgroundColor: "white",
        gridArea: "bottom",
        display: "flex",
      }}
    >
      <h2>Main</h2>
      <div style={{ width: "50%", margin: "auto" }}>
        <CardReversCostDisplay
          showGold={true}
          isVertical={false}
          cost={gameState.players[3].gemBank}
          showZeroCounts={true}
        />
      </div>
    </div>
  );
};
