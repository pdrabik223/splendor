
import type { GameState } from "../engine/gameState";
import { CardStackWidget, CardWidget } from "./cards/CardWidget";

import { VisitorStackWidget, VisitorWidget } from "./cards/VisitorWidget";
import { CostDisplay, CostDisplayOnCards } from "./CostDisplay";

export const BoardDisplay = ({ state }: { state: GameState }) => {
    const gridWidth = 5
    const gridHeight = 3
    return <div className="board-display">

        <section
            className="card-grid"
            style={{
                gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${1}, minmax(0, 1fr))`,
            }}
        >
            <VisitorStackWidget noCardsLeft={21} />
            {state.visitors.slice(0, 4).map((visitor, index) => (
                <VisitorWidget key={index} card={visitor} />
            ))}

        </section>

        <section
            className="card-grid"
            style={{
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
            className="card-grid gem-bank-grid"
            style={{
                gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
                gridTemplateRows: "minmax(0, 1fr)",
                height: "clamp(72px, 10vh, 120px)",
            }}
        >
            <div className="gem-bank-display" style={{ gridColumn: "2 / -1" }}>
                <CostDisplayOnCards
                    showGold={true}
                    isVertical={false}
                    cost={state.colorBank}
                    showZeroCounts={true}
                    size="min(12cqw, 120px, 100cqh)"
                    fontSize="min(6cqw, 48px, 50cqh)"
                />
            </div>
        </section>
    </div>

}