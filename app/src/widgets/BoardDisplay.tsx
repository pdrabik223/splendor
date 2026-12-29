import type { GameState } from "../engine/gameState";
import { CardStackWidget, CardWidget } from "./cards/CardWidget";

import { VisitorStackWidget, VisitorWidget } from "./cards/VisitorWidget";
import { CostDisplayOnCards } from "./CostDisplay";

export const BoardDisplay = ({ state }: { state: GameState }) => {
  const gridWidth = 5;
  const gridHeight = 3;

  const cards = state.getTableCards();

  return (
    <div
      style={{
        gridArea: "board",
        display: "grid",
        marginRight: "12px",
        marginLeft: "12px",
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
          //   padding: "0px 12px 12px 0px",
          gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${gridHeight}, minmax(0, 1fr))`,
        }}
      >
        <CardStackWidget level={3} noCardsLeft={21} />
        {cards[0].map((card, index) => (
          <CardWidget
            highlight={Math.random() < 0.2}
            disabled={Math.random() < 0.2}
            key={index}
            card={card}
          />
        ))}
        <CardStackWidget level={3} noCardsLeft={21} />

        {cards[1].map((card, index) => (
          <CardWidget
            highlight={Math.random() < 0.2}
            disabled={Math.random() < 0.2}
            key={index}
            card={card}
          />
        ))}
        <CardStackWidget level={3} noCardsLeft={21} />

        {cards[2].map((card, index) => (
          <CardWidget
            highlight={Math.random() < 0.2}
            disabled={Math.random() < 0.2}
            key={index}
            card={card}
          />
        ))}
      </section>
      <section
        style={{
          display: "grid",
          width: "100%",
          height: "min(7cqw, 120px, 40cqh)",
        }}
      >
        <CostDisplayOnCards cost={state.gemBank} />
      </section>
    </div>
  );
};
