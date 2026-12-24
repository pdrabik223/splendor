
import type { GameState } from "../engine/gameState";
import { CardWidget } from "./cards/CardWidget";

import { VisitorWidget } from "./cards/VisitorWidget";

export const BoardDisplay = ({ state }: { state: GameState }) => {
    const gridWidth = 4
    const gridHeight = 3
    return <>

        <section className="visitor-section" aria-labelledby="visitors-heading">
            <h2 id="visitors-heading">Visitors</h2>
            <div className="visitor-grid">
                {state.visitors.slice(0, 4).map((visitor, index) => (
                    <VisitorWidget key={index} card={visitor} />
                ))}
            </div>
        </section>
        <section
            className="card-grid"
            style={{
                gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${gridHeight}, minmax(0, 1fr))`,
            }}
        >
            {state.lvl1Cards.slice(0, gridWidth * gridHeight).map((card, index) => (
                <CardWidget key={index} card={card} />
            ))}
        </section>
    </>

}