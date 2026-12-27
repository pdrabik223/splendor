import type { GameState } from "../../engine/gameState";
import { getCostShapes } from "../GemWidget";

export const TopPlayerDisplay = ({
  gameState,
  bottomPlayerIndex,
}: {
  gameState: GameState;
  bottomPlayerIndex: number;
}) => {
  const player =
    gameState.players[(bottomPlayerIndex + 2) % gameState.players.length];

  return (
    <div
      style={{
        border: "1px solid #000",
        borderRadius: "8px",
        backgroundColor: "white",
        gridArea: "top",
        height: "100%",
        // display: "flex",
      }}
    >
      <h2>Randy</h2>

      <div
        style={{
          // position: "absolute",
          left: "5%",
          bottom: "5%",
          right: "5%",
          display: "flex",
          flexWrap: "wrap",
          flex: "1 1 160px",
          flexDirection: "row",
          alignItems: "end",
          height: "min(36%, 120px)",
        }}
      >
        {getCostShapes(player.countCardGems(), false, true, "card").map(
          ({ widget }) => (
            <>{widget}</>
          ),
        )}
      </div>

      <div
        style={{
          // position: "absolute",
          marginTop: "1%",
          left: "5%",
          bottom: "5%",
          right: "5%",
          display: "flex",
          flexWrap: "wrap",
          flex: "1 1 160px",
          flexDirection: "row",
          alignItems: "end",
          height: "min(36%, 120px)",
        }}
      >
        {getCostShapes(player.gemBank, false, false).map(({ widget }) => (
          <>{widget}</>
        ))}
      </div>
    </div>
    // </div>
  );
};
