import { colorToCSSColor, type Card } from "../../engine/definitions";
import TiltedCard, { TiltedCardLayer } from "../../../components/TiltedCard";
import type { CSSProperties } from "react";
import "./card.css";
import { CardFrontCostDisplay, CardReversCostDisplay } from "../CostDisplay";

export const CardStackWidget = ({
  level,
  noCardsLeft,
}: {
  level: Number;
  noCardsLeft: Number;
}) => {
  if (level && noCardsLeft) {
  }
  return (
    <>
      <TiltedCard
        imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
        // imageFilter={imageFilters[card.color]}
        altText="Sunset clouds"
        // captionText="Afterglow"
        containerHeight="96%"
        containerWidth="96%"
        imageHeight="100%"
        imageWidth="100%"
        rotateAmplitude={8}
        scaleOnHover={1.24}
        glare={0.5}
        shadow={0.5}
      >
        <div style={{ backgroundColor: "yellow" }}>noCardsLeft</div>
      </TiltedCard>
    </>
  );
};

export const CardWidget = ({ card }: { card: Card }) => {
  return (
    <>
      <TiltedCard
        imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
        // imageFilter={imageFilters[card.color]}
        altText="Sunset clouds"
        // captionText="Afterglow"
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
        <CardFront card={card} />
      </TiltedCard>
    </>
  );
};

const CardRevers = ({ card }: { card: Card }) => {
  var shapes = getCostShapes(card.cost, false, true);
  return (
    <div
      className="card-reverse"
      style={{ "--card-color": colorToCSSColor(card.color) } as CSSProperties}
    >
      <header className="card-reverse__header">
        <span className="card-reverse__points">{card.points} pts</span>
      </header>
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
    </div>
  );
};

const CardFront = ({ card }: { card: Card }) => {
  var shapes = getCostShapes(card.cost, true, true);

  return (
    <div style={{}}>
      <TiltedCardLayer depth={30} className="card-front__layer">
        {card.points > 0 && (
          <span className="card-front__points">{card.points} pts</span>
        )}
        <div
          style={{
            position: "absolute",
            left: "5%",
            bottom: "5%",
            right: "5%",
            display: "flex",
            flexWrap: "wrap",
            flex: "1 1 160px",
            flexDirection: "row",
            alignItems: "end",
            height: "20%",
          }}
        >
          {shapes.map(({ widget }) => (
            <>{widget}</>
          ))}
        </div>
      </TiltedCardLayer>
    </div>
  );
};

import { v4 as uuidv4 } from "uuid";
import { getCostShapes } from "../GemWidget";

export const TransparentCard = ({
  children,
  backContent,
}: {
  children: React.ReactNode;
  backContent: React.ReactNode;
}) => {
  return (
    <>
      <TiltedCard
        // imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
        // imageFilter={imageFilters[card.color]}
        // axis="both"
        key={uuidv4()}
        containerHeight="100%"
        containerWidth="100%"
        imageHeight="100%"
        imageWidth="100%"
        rotateAmplitude={8}
        scaleOnHover={1.24}
        glare={0.5}
        shadow={0.5}
        backContent={backContent}
        // style={{ display: "flex", textAlign: "center", alignItems: "center" }}
      >
        {children}
      </TiltedCard>
    </>
  );
};
