import { useState } from "react";
import { GameState } from "./engine/gameState";

import { AppBar } from "./widgets/AppBar";

import type { Gem } from "./engine/definitions";
import App from "./App";
import type { GameMove } from "./engine/moves";

interface GameStateEventPackage {
  timestamp: number;
  gameState: GameState;
  moves: GameMove[];
  events: LogEvent[];
}

interface LogEvent {
  level: "info" | "warning" | "error";
  message: string;
  origin: string;
  color?: Gem;
}

export const LandingPage = ({}: {}) => {
  const [showSettingsScreen, setShowSettingsScreen] = useState<boolean>(false);
  const [showSetLogScreen, setShowLogScreen] = useState<boolean>(false);
  const [eventLog, setEventLog] = useState<LogEvent[]>([]);

  //   if (error != null) return <p>Unable to load cards: {error}</p>;
  //   if (isLoading) return <p>Loading cards…</p>;
  if (showSettingsScreen)
    return (
      <SettingsScreen closeSettings={() => setShowSettingsScreen(false)} />
    );

  return (
    <>
      {showSetLogScreen && (
        <LogScreen closeScreen={() => setShowLogScreen(false)} />
      )}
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
        <AppBar
          openSettings={() => setShowSettingsScreen(true)}
          showLog={() => setShowLogScreen(true)}
        />
        <App />
      </main>
    </>
  );
};

const SettingsScreen = ({ closeSettings }: { closeSettings: () => void }) => {
  return (
    <div>
      <div
        style={{
          position: "fixed",
          inset: "0",
          width: "100vw",
          height: "100dvh",
          backgroundColor: "#8484849c",
          zIndex: "9999",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            width: "100%",
            minHeight: "100%",
            padding: "24px",
            boxSizing: "border-box",
          }}
        >
          <button
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              border: "none",
              background: "transparent",
              fontSize: "24px",
              cursor: "pointer",
            }}
            onClick={closeSettings}
          >
            ✕
          </button>

          <h1>Full Screen Modal</h1>
          <p>Your modal content goes here.</p>
        </div>
      </div>
    </div>
  );
};

const LogScreen = ({ closeScreen }: { closeScreen: () => void }) => {
  return (
    <div>
      <div
        style={{
          top: "56px",
          position: "fixed",
          right: 0,
          width: "50vw",
          height: "100dvh",
          backgroundColor: "#000000a6",
          zIndex: "9999",
        }}
      >
        <div
          style={{
            width: "100%",
            minHeight: "100%",
            padding: "24px",
            boxSizing: "border-box",
          }}
        >
          <button
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              border: "none",
              background: "transparent",
              fontSize: "24px",
              cursor: "pointer",
            }}
            onClick={closeScreen}
          >
            ✕
          </button>

          <h1>Full Screen Modal</h1>
          <p>Your modal content goes here.</p>
        </div>
      </div>
    </div>
  );
};
