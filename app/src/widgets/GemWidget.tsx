import type { CSSProperties, ReactElement } from "react";
import {
  Color,
  colorToCSSColor,
  colorToCSSColorLight,
} from "../engine/definitions";

import { v4 as uuidv4 } from "uuid";

import type { GemBank } from "../engine/gameState";

export function getCostShapes(
  cost: GemBank,
  skipZeros: boolean = false,
  skipGold: boolean = false,
  mode: "gem" | "card" = "gem",
): { widget: ReactElement }[] {
  let result: { widget: ReactElement }[] = [];

  let gems = [
    { color: Color.white, cost: cost.white },
    { color: Color.blue, cost: cost.blue },
    { color: Color.green, cost: cost.green },
    { color: Color.red, cost: cost.red },
    { color: Color.brown, cost: cost.brown },
  ];

  if (!skipGold) gems.push({ color: Color.gold, cost: cost.gold });

  for (let gem of gems) {
    if (!(skipZeros && gem.cost == 0)) {
      if (mode == "gem")
        result.push({
          widget: <Shape color={gem.color} number={gem.cost} />,
        });
      else {
        result.push({
          widget: <CardShape color={gem.color} number={gem.cost} />,
        });
      }
    }
  }

  return result;
}

export function Shape({
  color = Color.blue,
  number,
}: {
  color?: Color;
  number?: number | string | undefined;
}) {
  return (
    <div
      key={uuidv4()}
      style={{
        height: "100%",
        // width: "100%",
        aspectRatio: "1 / 1",
        backgroundColor: colorToCSSColor(color),
        clipPath: "circle(50%)",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        margin: "auto",
      }}
    >
      <div
        key={uuidv4()}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "78%",
          width: "78%",
          margin: "auto",
          backgroundColor: colorToCSSColorLight(color),
          clipPath: "circle(50%)",
        }}
      >
        {number !== undefined && number !== null && (
          <span
            key={uuidv4()}
            style={{
              fontWeight: 700,
              color: colorToCSSColor(color),
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            {number}
          </span>
        )}
      </div>
    </div>
  );
}

export function CardShape({
  color = Color.blue,
  number,
}: {
  color?: Color;
  number?: number | string | undefined;
}) {
  return (
    <div
      key={uuidv4()}
      style={{
        height: "100%",
        // width: "100%",

        aspectRatio: "1 / 1.2",
        backgroundColor: colorToCSSColorLight(color),
        borderWidth: "6px",
        borderColor: colorToCSSColor(color),
        borderStyle: "solid",
        borderRadius: "10%",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        margin: "auto",
      }}
    >
      <div
        key={uuidv4()}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "78%",
          width: "78%",
          margin: "auto",
        }}
      >
        {number !== undefined && number !== null && (
          <span
            key={uuidv4()}
            style={{
              fontWeight: 700,
              color: colorToCSSColor(color),
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            {number}
          </span>
        )}
      </div>
    </div>
  );
}
