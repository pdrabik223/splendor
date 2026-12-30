import type { GameState } from "../../engine/gameState";
import { getCostShapes } from "../GemWidget";
import PillNav from "../../../components/PillNav";
import { colorToCSSColor, Gem } from "../../engine/definitions";
export const MainPlayerDisplay = ({
  gameState,
  bottomPlayerIndex,
}: {
  gameState: GameState;
  bottomPlayerIndex: number;
}) => {
  const player = gameState.players[bottomPlayerIndex];

  //   const gems = getCostShapes(player.gemBank, false, false);

  return (
    <div
      style={{
        // border: "1px solid #000",
        borderRadius: "8px",
        // backgroundColor: "white",
        gridArea: "bottom",
        marginBottom: "8px",
        // display: "flex",
      }}
    >
      {/* <h2>Main</h2> */}
      <div
        style={{
          margin: "auto",
          width: "100%",
          backgroundColor: "red",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <PillNav
          items={[{ label: "Abandon", color: Gem.red }]}
          highlightColor={colorToCSSColor(Gem.red)}
          itemStyle="pill"
          hoverEffect="fill"
          indicator="dot"
          layout="split"
          surface="glass"
          size="md"
          bounce={0.3}
          stretch={0.5}
          collapse="auto"
          onItemClick={(item) => {}}
        />
        <PillNav
          items={[
            { label: "Get Gems", color: Gem.blue },
            { label: "Buy Card", color: Gem.green },
            { label: "Reserve Card", color: Gem.gold },
          ]}
          highlightColor={colorToCSSColor(Gem.white)}
          itemStyle="pill"
          hoverEffect="fill"
          indicator="dot"
          layout="split"
          surface="glass"
          size="md"
          bounce={0.3}
          stretch={0.5}
          collapse="auto"
          onItemClick={(item) => {}}
        />
        <PillNav
          items={[{ label: "Skip turn", color: Gem.green }]}
          itemStyle="pill"
          theme="light"
          hoverEffect="fill"
          indicator="dot"
          layout="split"
          surface="glass"
          size="md"
          bounce={0.3}
          stretch={0.5}
          collapse="auto"
          highlightColor={colorToCSSColor(Gem.green)}
          onItemClick={(item) => {}}
        />
      </div>
      <div
        style={{
          // border: "1px solid #000",
          borderRadius: "8px",
          // backgroundColor: "white",
          gridArea: "bottom",
          marginBottom: "8px",
          // display: "flex",
        }}
      >
        <div
          style={{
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
      </div>
    </div>
  );
};
