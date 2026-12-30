import { GemBank, type GameState } from "../engine/gameState";
import {
  CardStackWidget,
  CardWidget,
  TransparentCard,
} from "./cards/CardWidget";

import { VisitorStackWidget, VisitorWidget } from "./cards/VisitorWidget";
import { CostDisplayOnCards } from "./CostDisplay";
import { getCostShapes } from "./GemWidget";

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

export const CompactBoardDisplay = ({ state }: { state: GameState }) => {
  const gridWidth = 4;
  const gridHeight = 3;

  const cards = state.getTableCards();

  var shapes = getCostShapes(state.gemBank, true, false);
  var shapeReverses = getCostShapes(new GemBank(), true, false);

  return (
    <div
      style={{
        gridArea: "board",
        // display: "grid",
        marginRight: "12px",
        marginLeft: "12px",
        
        gap: "16px",
        display: "flex",
        // gridTemplateRows: "minmax(0, 1fr) minmax(0, 3fr) auto",
      }}
    >
      <div style={{ flex: 1 }}>
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            height: "100%",
            width: "100%",
          }}
        >
          {shapes.map(({ widget }) => (
            <TransparentCard backContent={<>{widget}</>}>
              {widget}
            </TransparentCard>
          ))}
        </div>
      </div>
      <div style={{ flex: 5 }}>
      

        <section
          style={{
            display: "grid",
            width: "100%",
            height: "100%",
            gap: "12px",
            gridTemplateColumns: `repeat(${4}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${4}, minmax(0, 1fr))`,
          }}
        >
          {state.visitors.slice(0, 4).map((visitor, index) => (
            <VisitorWidget key={index} card={visitor} />
          ))}
          {cards[2].map((card, index) => (
            <CardWidget
              highlight={Math.random() < 0.2}
              disabled={Math.random() < 0.2}
              key={index}
              card={card}
            />
          ))}

          {cards[1].map((card, index) => (
            <CardWidget
              highlight={Math.random() < 0.2}
              disabled={Math.random() < 0.2}
              key={index}
              card={card}
            />
          ))}

          {cards[0].map((card, index) => (
            <CardWidget
              highlight={Math.random() < 0.2}
              disabled={Math.random() < 0.2}
              key={index}
              card={card}
            />
          ))}
        </section>
      </div>
    </div>
  );
};
