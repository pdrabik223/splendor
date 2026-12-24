import { Color, colorToCSSColor } from "../engine/definitions";
import type { Visitor } from "../engine/visitor";
import type { CSSProperties } from "react";
import TiltedCard, { TiltedCardLayer } from "../../components/TiltedCard";
import { getCostShapes } from "./card";
import "./card.css";

export const CardWidget = ({ card }: { card: Visitor }) => {
    const costs = getCostShapes(card.cost);

    return (
        <div className="visitor-card-frame">
            <TiltedCard
                imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
                altText="Visitor card"
                captionText={`Visitor card: ${card.points} points`}
                containerHeight="min(96cqw, 96cqh)"
                containerWidth="min(96cqw, 96cqh)"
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
                    <div className="card-front__costs" role="group" aria-label="Visitor cost">
                        {costs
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
        </div>
    );
};

export const CardRevers = ({ card }: { card: Visitor }) => (
    <div
        className="card-reverse"
        style={{ "--card-color": colorToCSSColor(Color.gold) } as CSSProperties}
    >
        <header className="card-reverse__header">
            <span>Visitor</span>
            {card.points > 0 && <span className="card-reverse__points">{card.points} pts</span>}
        </header>
        <div className="card-reverse__costs" role="group" aria-label="Visitor cost">
            {getCostShapes(card.cost)
                .filter(({ number }) => number > 0)
                .map(({ area, ShapeComponent, color, number }) => (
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
        <footer className="card-reverse__footer">Required cost</footer>
    </div>
);
