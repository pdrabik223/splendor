
import type { CSSProperties } from "react"
import type { GemBank } from "../engine/gameState"
import { getCostShapes } from "./GemWidget";
import { TransparentCard } from "./cards/CardWidget";

export const CostDisplay = ({
    isVertical = true,
    showGold = false,
    showZeroCounts = false,
    cost,
    size,
    fontSize,
}: {
    isVertical: boolean;
    showGold: boolean;
    showZeroCounts: boolean;
    cost: GemBank;
    size?: CSSProperties["width"];
    fontSize?: CSSProperties["fontSize"];
}) => {


    var shapes = getCostShapes(cost, !showZeroCounts, !showGold, size, fontSize);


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



export const CostDisplayOnCards = ({
    isVertical = true,
    showGold = false,
    showZeroCounts = false,
    cost,
    size,
    fontSize,
}: {
    isVertical: boolean;
    showGold: boolean;
    showZeroCounts: boolean;
    cost: GemBank;
    size?: CSSProperties["width"];
    fontSize?: CSSProperties["fontSize"];
}) => {


    var shapes = getCostShapes(cost, !showZeroCounts, !showGold, size, fontSize);


    if (isVertical)
        return <div className="card-reverse__costs" role="group" aria-label="Visitor cost">
            {shapes.map(({ area, widget }) => (
                <TransparentCard>
                    <div className={`card-reverse__cost card-reverse__cost--${area}`} key={area}>
                        <>{widget}</>
                    </div>
                </TransparentCard>
            ))}
        </div>

    return <>
        <div className="card-front__costs" role="group" aria-label="Card cost">
            {shapes.map(({ widget }) => (
                <TransparentCard>
                    <div style={{ margin: "auto", textAlign: "center" }}>
                        <div style={{ margin: "auto" }}>
                            {widget}
                        </div >
                    </div>
                </TransparentCard>
            ))}
        </div>
    </>

}