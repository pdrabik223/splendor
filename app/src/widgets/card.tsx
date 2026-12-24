import { Color, colorToCSSColor, type Card, type Cost } from "../engine/definitions"
import TiltedCard, { TiltedCardLayer } from "../../components/TiltedCard";
import type { CSSProperties } from "react";
import "./card.css";

export const CardWidget = ({ card }: { card: Card }) => {

    return <>
        <TiltedCard
            imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
            // imageFilter={imageFilters[card.color]}
            altText="Sunset clouds"
            captionText="Afterglow"
            containerHeight="96%"
            containerWidth="96%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={8}
            scaleOnHover={1.24}
            glare={0.5}
            shadow={0.5}
            backContent={<CardRevers card={card} />}
        >
            <TiltedCardLayer depth={30} className="card-front__layer">
                {card.points > 0 && (
                    <span className="card-front__points" aria-label={`${card.points} points`}>
                        {card.points} pts
                    </span>
                )}
                <div className="card-front__costs" role="group" aria-label="Card cost">
                    {getCostShapes(card.cost)
                        .filter(({ number }) => number > 0)
                        .map(({ area, ShapeComponent, color, number }) => (
                            <ShapeComponent
                                key={area}
                                className="card-front__shape"
                                color={colorToCSSColor(color)}
                                size="min(14cqw, 16cqh)"
                                fontSize="min(7cqw, 8cqh)"
                                textColor={color === Color.white ? "#333333" : "#FFFFFF"}
                                number={number}
                            />
                        ))}
                </div>
            </TiltedCardLayer>
        </TiltedCard>
    </>
}


export const CardRevers = ({ card }: { card: Card }) => {
    const costs = getCostShapes(card.cost);

    return (
        <div
            className="card-reverse"
            style={{ "--card-color": colorToCSSColor(card.color) } as CSSProperties}
        >
            <header className="card-reverse__header">

                <span className="card-reverse__points">{card.points} pts</span>
            </header>
            <div className="card-reverse__costs" role="group" aria-label="Card cost">
                {costs.map(({ area, ShapeComponent, color, number }) => (
                    <div className={`card-reverse__cost card-reverse__cost--${area}`} key={area}>
                        <ShapeComponent
                            color={colorToCSSColor(color)}
                            size="min(100%, 11cqh)"
                            fontSize="min(5cqh, 0.75rem)"
                            textColor={color === Color.white ? "#333333" : "#FFFFFF"}
                            number={number}
                        />
                    </div>
                ))}
            </div>

        </div>
    );
}


export function getCostShapes(cost: Cost) {
    return [
        { area: "white", ShapeComponent: Triangle, color: Color.white, number: cost.white },
        { area: "blue", ShapeComponent: Square, color: Color.blue, number: cost.blue },
        { area: "green", ShapeComponent: Hexagon, color: Color.green, number: cost.green },
        { area: "red", ShapeComponent: Pentagon, color: Color.red, number: cost.red },
        { area: "brown", ShapeComponent: Septagon, color: Color.brown, number: cost.brown },
    ] as const;
}

export type ShapeType =
    | "circle"
    | "triangle"
    | "square"
    | "pentagon"
    | "hexagon"
    | "septagon"
    | "octagon";

export interface ShapeProps {
    type?: ShapeType;
    color?: string;
    size?: CSSProperties["width"];
    number?: number | string;
    fontSize?: CSSProperties["fontSize"];
    fontWeight?: CSSProperties["fontWeight"];
    textColor?: string;
    className?: string;
    style?: CSSProperties;
}

const shapes: Record<ShapeType, string> = {
    circle: "circle(50%)",
    triangle: "polygon(50% 0%, 0% 100%, 100% 100%)",
    square: "inset(0)",
    pentagon:
        "polygon(50% 0%, 100% 38%, 81% 100%, 19% 100%, 0% 38%)",
    hexagon:
        "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
    septagon:
        "polygon(50% 0%, 89% 19%, 100% 62%, 72% 100%, 28% 100%, 0% 62%, 11% 19%)",
    octagon:
        "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)"
};

export function Shape({
    type = "circle",
    color = "#456B91",
    size = 64,
    number,
    fontSize = typeof size === "number" ? size * 0.4 : "1em",
    fontWeight = 700,
    textColor = "#FFFFFF",
    className = "",
    style = {}
}: ShapeProps) {
    return (
        <div
            className={className}
            style={{
                width: size,
                height: typeof size === "number" ? size : "auto",
                aspectRatio: "1 / 1",
                backgroundColor: color,
                clipPath: shapes[type],
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: textColor,
                fontSize,
                fontWeight,
                ...style
            }}
        >
            {number !== undefined && number !== null && (
                <span
                    style={{
                        color: textColor,
                        lineHeight: 1,
                        userSelect: "none"
                    }}
                >
                    {number}
                </span>
            )}
        </div>
    );
}

// Individual shape components

type IndividualShapeProps = Omit<ShapeProps, "type">;

export const Circle = (props: IndividualShapeProps) => (
    <Shape type="circle" {...props} />
);

export const Triangle = (props: IndividualShapeProps) => (
    <Shape type="triangle" {...props} />
);

export const Square = (props: IndividualShapeProps) => (
    <Shape type="square" {...props} />
);

export const Pentagon = (props: IndividualShapeProps) => (
    <Shape type="pentagon" {...props} />
);

export const Hexagon = (props: IndividualShapeProps) => (
    <Shape type="hexagon" {...props} />
);

export const Septagon = (props: IndividualShapeProps) => (
    <Shape type="septagon" {...props} />
);

export const Octagon = (props: IndividualShapeProps) => (
    <Shape type="octagon" {...props} />
);