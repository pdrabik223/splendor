import type { CSSProperties, ReactElement } from "react";
import { Color, colorToCSSColor } from "../engine/definitions";
import type { GemBank } from "../engine/gameState";


export function getCostShapes(
    cost: GemBank,
    skipZeros: boolean = false,
    skipGold: boolean = false,
    size?: CSSProperties["width"],
    fontSize?: CSSProperties["fontSize"],
): { area: string, widget: ReactElement }[] {
    // returns gemWidgets with numbers inside
    let result: { area: string, widget: ReactElement }[] = [];

    if (!(skipZeros && cost.white == 0)) {
        result.push({
            area: "white", widget: <Shape
                key={'white'}

                type="square"
                className="card-front__shape"
                color={colorToCSSColor(Color.white)}
                size={size}
                fontSize={fontSize}
                textColor={"#333333"}
                number={cost.white}
            />
        })
    }

    if (!(skipZeros && cost.blue == 0)) {
        result.push({
            area: "blue", widget: <Shape
                key={'blue'}
                type="pentagon"
                className="card-front__shape"
                color={colorToCSSColor(Color.blue)}
                size={size}
                fontSize={fontSize}
                textColor={"#FFFFFF"}
                number={cost.blue}
            />
        })
    }

    if (!(skipZeros && cost.green == 0)) {
        result.push({
            area: "green", widget: <Shape
                key={'green'}
                type="hexagon"
                className="card-front__shape"
                color={colorToCSSColor(Color.green)}
                size={size}
                fontSize={fontSize}
                textColor={"#FFFFFF"}
                number={cost.green}
            />
        })
    }

    if (!(skipZeros && cost.red == 0)) {
        result.push({
            area: "red", widget: <Shape
                key={'red'}
                type="septagon"
                className="card-front__shape"
                color={colorToCSSColor(Color.red)}
                size={size}
                fontSize={fontSize}
                textColor={"#FFFFFF"}
                number={cost.red}
            />
        })
    }

    if (!(skipZeros && cost.brown == 0)) {
        result.push({
            area: "brown", widget: <Shape
                key={'brown'}
                type="octagon"
                className="card-front__shape"
                color={colorToCSSColor(Color.brown)}
                size={size}
                fontSize={fontSize}
                textColor={"#FFFFFF"}
                number={cost.brown}
            />
        })
    }

    if (!skipGold) {
        if (!(skipZeros && cost.gold == 0))
            result.push({
                area: "gold", widget: <Shape
                    key={'gold'}

                    className="card-front__shape"
                    color={colorToCSSColor(Color.gold)}
                    size={size ?? "min(14cqw, 16cqh)"}
                    fontSize={fontSize ?? "min(7cqw, 8cqh)"}
                    textColor={"#FFFFFF"}
                    number={cost.gold}
                />
            })
    }
    return result;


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
    size = "min(14cqw, 16cqh)",
    number,
    fontSize = "min(7cqw, 8cqh)",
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