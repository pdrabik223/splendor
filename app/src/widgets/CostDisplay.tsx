
import type { GemBank } from "../engine/gameState"
import { getCostShapes } from "./GemWidget";

export const CostDisplay = ({ isVertical = true, showGold = false, showZeroCounts = false, cost }: { isVertical: boolean, showGold: boolean, showZeroCounts: boolean, cost: GemBank }) => {


    var shapes = getCostShapes(cost, !showZeroCounts, !showGold);


    if (isVertical)
        return <div className="card-reverse__costs" role="group" aria-label="Visitor cost">
            {shapes.map(({ area, widget }) => (
                <div className={`card-reverse__cost card-reverse__cost--${area}`} key={area}>
                    <>{widget}</>
                </div>
            ))}
        </div>

    return <>
        <div className="card-front__costs" role="group" aria-label="Card cost">
            {shapes.map(({ widget }) => (
                <>{widget}</>
            ))}
        </div>
    </>

}
