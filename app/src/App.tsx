import { useEffect, useState } from "react";
import "./App.css";
import { GameState } from "./engine/gameState";
import { BoardDisplay } from "./widgets/BoardDisplay";
import { PlayerInfoBar } from "./widgets/PlayerInfoBar";

function App() {

  const [gameState, setGameState] = useState<GameState>(new GameState());
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    try {
      GameState.LoadCardsFromMemory().then((val) => { setGameState(val), setIsLoading(false) })
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setIsLoading(false);
    }

  }, []);

  if (error != null) return <p className="card-page__message" role="alert">Unable to load cards: {error}</p>
  if (isLoading) return <p className="card-page__message" role="status">Loading cards…</p>

  return (
    <main className="card-page">
      <header style={{ height: "60px", width: "100%", backgroundColor: "black" }} />
      <BoardDisplay state={gameState} />
      <PlayerInfoBar isVertical={false} props={gameState.players[0]} />
    </main>
  )
}

export default App

