import { colorToCSSColor, Gem, type Card } from "../../engine/definitions";
import TiltedCard, { TiltedCardLayer } from "../../../components/TiltedCard";
import type { CSSProperties } from "react";
import "./card.css";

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
        <TiltedCardLayer depth={30} className="card-front__layer">
          <div>{noCardsLeft.toString()}</div>
        </TiltedCardLayer>
      </TiltedCard>
    </>
  );
};

export const CardWidget = ({
  card,
  showTooltip,
  onSelect,
  onReserve,
  highlight = false,
  disabled = false,
}: {
  card: Card;
  showTooltip?: boolean;
  onSelect?: () => void;
  onReserve?: () => void;
  highlight?: boolean;
  disabled?: boolean;
}) => {
  return (
    <div
      style={{
        scale: `${highlight ? 1.2 : 1}`,
        zIndex: highlight ? 999 : undefined,
      }}
    >
      <TiltedCard
        imageSrc={getImage(card)}
        containerHeight="96%"
        containerWidth="96%"
        imageHeight="100%"
        imageWidth="100%"
        rotateAmplitude={8}
        scaleOnHover={1.24}
        glare={0.5}
        onClick={onSelect}
        shadow={0.5}
        floating={highlight} // makes it jiggle
        backContent={<CardRevers card={card} />}
        style={{
          filter: disabled ? "grayscale(100%)" : "grayscale(0%)",
          transition: "filter 0.3s ease",
        }}
      >
        <CardFront card={card} />
      </TiltedCard>
    </div>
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
        <CardPoints value={card.points} color={card.color} />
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
        {shapes.map(({ widget }, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flex: "0 0 auto",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
            }}
          >
            {widget}
          </div>
        ))}
      </div>
    </div>
  );
};

const CardPoints = ({ value, color }: { value?: number; color?: Gem }) => {
  return (
    <>
      {value != undefined && value > 0 && (
        <span
          style={{
            position: "absolute",
            top: "5%",
            left: "5%",
            padding: "0.25em 0.55em",
            borderRadius: "999px",
            background: "rgb(0 0 0 / 65%)",
            color: `${color != undefined ? colorToCSSColor(color) : "#fff"}`,
            fontSize: "max(0.5rem, min(8cqw, 8cqh))",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          {value} pts
        </span>
      )}
    </>
  );
};

const CardFront = ({ card }: { card: Card }) => {
  var shapes = getCostShapes(card.cost, true, true);

  return (
    <div style={{}}>
      <TiltedCardLayer depth={30} className="card-front__layer">
        <CardPoints value={card.points} />
        <span
          style={{
            position: "absolute",
            top: "0px",
            right: "0px",
            height: "min(40%, 120px)",
            margin: "4%",
          }}
        >
          <CardShape color={card.color} number={1} />
        </span>
        <div
          className="card-front__costs"
          style={{
            position: "absolute",
            bottom: "5%",
            left: "5%",
            right: "5%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "2%",
            height: "min(17cqw, 17cqh, 120px)",
            flexWrap: "nowrap",
            // gap: "0.5cqh",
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
import { CardShape, getCostShapes } from "../GemWidget";
import { getImage } from "../../GemImageMapping";

export const TransparentCard = ({
  children,
  backContent,
}: {
  children: React.ReactNode;
  backContent: React.ReactNode;
}) => {
  return (
    <div
      style={{
        containerType: "size",
        display: "grid",
        placeItems: "center",
        width: "100%",
        height: "100%",
      }}
    >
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
    </div>
  );
};
