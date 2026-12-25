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

  return <>
    <main className="card-page">

      <header className="app-bar">
        <div className="app-bar__title">
          <h1>My Game</h1>
        </div>

        <div className="app-bar__actions">
          <button onClick={() => { }}>Settings</button>
          <button onClick={() => { }}>Menu</button>
        </div>
      </header>

      <BoardDisplay state={gameState} />

      <section className="player-slot player-slot--top" >
        <PlayerInfoBar isVertical={false} props={gameState.players[1]} />
      </section>
      <section className="player-slot player-slot--left" >
        <PlayerInfoBar isVertical={true} props={gameState.players[2]} />
      </section>
      <section className="player-slot player-slot--right" >
        <PlayerInfoBar isVertical={true} props={gameState.players[3]} />
      </section>
      <section className="player-slot player-slot--bottom" >
        <PlayerInfoBar isVertical={false} props={gameState.players[0]} />
      </section>

    </main >
  </>
}

export default App

