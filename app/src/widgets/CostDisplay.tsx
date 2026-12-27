import type { CSSProperties } from "react";
import { GemBank } from "../engine/gameState";
import { getCostShapes } from "./GemWidget";
import { TransparentCard } from "./cards/CardWidget";

export const CardReversCostDisplay = ({
  isVertical = true,
  showGold = false,
  showZeroCounts = false,
  cost,
}: {
  isVertical: boolean;
  showGold: boolean;
  showZeroCounts: boolean;
  cost: GemBank;
}) => {
  var shapes = getCostShapes(cost, !showZeroCounts, !showGold);

  if (isVertical)
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          height: "100%",
          width: "100%",
        }}
      >
        {shapes.map(({ widget }) => (
          <>{widget}</>
        ))}
      </div>
    );

  return (
    <>
      <div
        style={{
          //   backgroundColor: "red",
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {shapes.map(({ widget }) => (
          <>{widget}</>
        ))}
      </div>
    </>
  );
};

export const PlayerVerticalGemDisplay = ({
  isVertical = true,
  showGold = false,
  showZeroCounts = false,
  cost,
}: {
  isVertical: boolean;
  showGold: boolean;
  showZeroCounts: boolean;
  cost: GemBank;
}) => {
  var shapes = getCostShapes(cost, !showZeroCounts, !showGold);
  return (
    <div
      style={{
        backgroundColor: "red",
        height: "100%",
        //   margin: "auto",
        display: "flex",
        flexDirection: "column",
        //   alignItems: "center",
        // justifyContent: "space-between",
        //   height: "100%",
        width: "100%",
      }}
    >
      {shapes.map(({ widget }) => (
        <>{widget}</>
      ))}
    </div>
  );
};

export const CardFrontCostDisplay = ({
  isVertical = true,
  showGold = false,
  showZeroCounts = false,
  cost,
}: {
  isVertical: boolean;
  showGold: boolean;
  showZeroCounts: boolean;
  cost: GemBank;
}) => {
  var shapes = getCostShapes(cost, !showZeroCounts, !showGold);

  return (
    <>
      <div
        style={{
          // backgroundColor: "red",

          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
          //   gap: "2%",
          //   padding: "2%",
        }}
      >
        {shapes.map(({ widget }) => (
          <>{widget}</>
        ))}
      </div>
    </>
  );
};

import { v4 as uuidv4 } from "uuid";

export const CostDisplayOnCards = ({ cost }: { cost: GemBank }) => {
  var shapes = getCostShapes(cost, true, false);
  var shapeReverses = getCostShapes(new GemBank(), true, false);

  return (
    <>
      <div
        style={{
          position: "relative",
          //   backgroundColor: "red",
          //   top: "5%",
          //   left: "5%",
          //   right: "5%",
          display: "flex",
          height: "100%",
          width: "100%",
          //   alignItems: "center",
          //   justifyContent: "space-between",
          //   gap: "1cqh",
        }}
      >
        {shapes.map(({ widget }) => (
          <TransparentCard key={uuidv4()} backContent={<>{widget}</>}>
            {widget}
          </TransparentCard>
        ))}
      </div>
    </>
  );
};
