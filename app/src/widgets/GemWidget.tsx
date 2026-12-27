import type { CSSProperties, ReactElement } from "react";
import {
  Color,
  colorToCSSColor,
  colorToCSSColorLight,
} from "../engine/definitions";
import type { GemBank } from "../engine/gameState";

export function getCostShapes(
  cost: GemBank,
  skipZeros: boolean = false,
  skipGold: boolean = false,
): { widget: ReactElement }[] {
  // returns gemWidgets with numbers inside
  let result: { widget: ReactElement }[] = [];

  if (!(skipZeros && cost.white == 0)) {
    result.push({
      widget: <Shape color={Color.white} number={cost.white} />,
    });
  }

  if (!(skipZeros && cost.blue == 0)) {
    result.push({
      widget: <Shape color={Color.blue} number={cost.blue} />,
    });
  }

  if (!(skipZeros && cost.green == 0)) {
    result.push({
      widget: <Shape color={Color.green} number={cost.green} />,
    });
  }

  if (!(skipZeros && cost.red == 0)) {
    result.push({
      widget: <Shape color={Color.red} number={cost.red} />,
    });
  }

  if (!(skipZeros && cost.brown == 0)) {
    result.push({
      widget: <Shape color={Color.brown} number={cost.brown} />,
    });
  }

  if (!skipGold) {
    if (!(skipZeros && cost.gold == 0))
      result.push({
        widget: <Shape color={Color.gold} number={cost.gold} />,
      });
  }
  return result;
}

import { v4 as uuidv4 } from "uuid";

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
        aspectRatio: "1 / 1",
        backgroundColor: colorToCSSColor(color),
        clipPath: "circle(20%)",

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
