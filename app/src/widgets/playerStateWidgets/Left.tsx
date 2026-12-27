import type { GameState } from "../../engine/gameState";
import { getCostShapes } from "../GemWidget";

export const LeftPlayerDisplay = ({
  gameState,
  bottomPlayerIndex,
}: {
  gameState: GameState;
  bottomPlayerIndex: number;
}) => {
  const player =
    gameState.players[(bottomPlayerIndex + 3) % gameState.players.length];
  return (
    <div
      style={{
        marginLeft: "8px",
        border: "1px solid #000",
        borderRadius: "8px",
        backgroundColor: "white",
        gridArea: "left",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
      }}
    >
      <h2>Lefty</h2>
      <div
        style={{
          display: "flex",
          flex: "1",
          minHeight: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            flex: "1",
            flexDirection: "column",
            alignItems: "start",
            justifyContent: "center",
            minWidth: 0,
          }}
        >
          {getCostShapes(player.countCardGems(), false, true, "card").map(
            ({ widget }, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  flex: "1 1 0",
                  width: "100%",
                  maxHeight: "min(5vw, 10vh)",
                  minHeight: 0,
                  justifyContent: "center",
                }}
              >
                {widget}
              </div>
            ),
          )}
        </div>
        <div
          style={{
            display: "flex",
            flex: "1",
            flexDirection: "column",
            alignItems: "end",
            justifyContent: "center",
            minWidth: 0,
          }}
        >
          {getCostShapes(player.gemBank, false, false).map(
            ({ widget }, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  flex: "1 1 0",
                  width: "100%",
                  maxHeight: "min(5vw, 10vh)",
                  minHeight: 0,
                  justifyContent: "center",
                }}
              >
                {widget}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
};
