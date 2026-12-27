import type { GameState } from "../engine/gameState";
import { CardStackWidget, CardWidget } from "./cards/CardWidget";

import { VisitorStackWidget, VisitorWidget } from "./cards/VisitorWidget";
import { CostDisplayOnCards } from "./CostDisplay";

export const BoardDisplay = ({ state }: { state: GameState }) => {
  const gridWidth = 5;
  const gridHeight = 3;
  return (
    <div
      style={{
        gridArea: "board",
        display: "grid",
        // flexDirection: "column",
        gridTemplateRows: "minmax(0, 1fr) minmax(0, 3fr) auto",
      }}
    >
      <section
        style={{
          display: "grid",
          width: "100%",
          height: "100%",
          gap: "12px",
          gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
          //   gridTemplateRows: `repeat(${1})`,
        }}
      >
        <VisitorStackWidget noCardsLeft={21} />
        {state.visitors.slice(0, 4).map((visitor, index) => (
          <VisitorWidget key={index} card={visitor} />
        ))}
      </section>

      <section
        style={{
          display: "grid",
          width: "100%",
          height: "100%",
          gap: "12px",
          gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${gridHeight}, minmax(0, 1fr))`,
        }}
      >
        <CardStackWidget level={3} noCardsLeft={21} />
        {state.lvl3Cards.slice(0, gridWidth - 1).map((card, index) => (
          <CardWidget key={index} card={card} />
        ))}
        <CardStackWidget level={3} noCardsLeft={21} />

        {state.lvl2Cards.slice(0, gridWidth - 1).map((card, index) => (
          <CardWidget key={index} card={card} />
        ))}
        <CardStackWidget level={3} noCardsLeft={21} />

        {state.lvl1Cards.slice(0, gridWidth - 1).map((card, index) => (
          <CardWidget key={index} card={card} />
        ))}
      </section>
      <section
        style={{
          //   backgroundColor: "orange",
          display: "grid",

          width: "100%",
          //   gap: "12px",
          height: "min(7cqw, 120px, 40cqh)",
        }}
      >
        <CostDisplayOnCards cost={state.colorBank} />
      </section>
    </div>
  );
};
