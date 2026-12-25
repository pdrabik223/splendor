import type { CSSProperties, ReactElement } from "react";
import { Color, colorToCSSColor, colorToCSSColorLight } from "../engine/definitions";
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

                className="card-front__shape"
                color={Color.white}
                size={size}
                fontSize={fontSize}

                number={cost.white}
            />
        })
    }

    if (!(skipZeros && cost.blue == 0)) {
        result.push({
            area: "blue", widget: <Shape
                key={'blue'}

                className="card-front__shape"
                color={Color.blue}
                size={size}
                fontSize={fontSize}

                number={cost.blue}
            />
        })
    }

    if (!(skipZeros && cost.green == 0)) {
        result.push({
            area: "green", widget: <Shape
                key={'green'}

                className="card-front__shape"
                color={Color.green}
                size={size}
                fontSize={fontSize}

                number={cost.green}
            />
        })
    }

    if (!(skipZeros && cost.red == 0)) {
        result.push({
            area: "red", widget: <Shape
                key={'red'}

                className="card-front__shape"
                color={Color.red}
                size={size}
                fontSize={fontSize}

                number={cost.red}
            />
        })
    }

    if (!(skipZeros && cost.brown == 0)) {
        result.push({
            area: "brown", widget: <Shape
                key={'brown'}
                className="card-front__shape"
                color={Color.brown}
                size={size}
                fontSize={fontSize}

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
                    color={Color.gold}
                    size={size ?? "min(14cqw, 16cqh)"}
                    fontSize={fontSize ?? "min(7cqw, 8cqh)"}
                    number={cost.gold}
                />
            })
    }
    return result;


}

export interface ShapeProps {
    color?: Color;
    size?: CSSProperties["width"];
    number?: number | string;
    fontSize?: CSSProperties["fontSize"];
    className?: string;
    style?: CSSProperties;
}


export function Shape({
    color = Color.blue,
    size = "min(14cqw, 16cqh)",
    number,
    fontSize = "min(7cqw, 8cqh)",
    className = "",
    style = {}
}: ShapeProps) {
    return (
        <div
            className={className}
            style={{
                width: size,
                height: size,
                aspectRatio: "1 / 1",
                backgroundColor: colorToCSSColor(color),
                clipPath: "circle(50%)",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                fontSize,
                fontWeight: 700,
                ...style
            }}
        >
            <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center", height: "78%", width: "78%", margin: "auto", backgroundColor: colorToCSSColorLight(color), clipPath: "circle(50%)",
            }}>
                {number !== undefined && number !== null && (
                    <span
                        style={{

                            color: colorToCSSColor(color),
                            lineHeight: 1,
                            userSelect: "none"
                        }}
                    >
                        {number}
                    </span>
                )}
            </div>
        </div>
    );
}
