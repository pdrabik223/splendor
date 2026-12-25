import { Color, colorToCSSColor } from "../../engine/definitions";
import type { Visitor } from "../../engine/visitor";
import type { CSSProperties } from "react";
import TiltedCard, { TiltedCardLayer } from "../../../components/TiltedCard";
import "./card.css";
import { CostDisplay } from "../CostDisplay";

export const VisitorStackWidget = ({ noCardsLeft }: { noCardsLeft: number }) => {

    return (
        <div className="visitor-card-frame">
            <TiltedCard
                imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
                altText="Visitor card"
                captionText={`Visitor cards`}
                containerHeight="min(96cqw, 96cqh)"
                containerWidth="min(96cqw, 96cqh)"
                imageHeight="100%"
                imageWidth="100%"
                rotateAmplitude={8}
                scaleOnHover={1.24}
                glare={0.5}
                shadow={0.5}
            >
                <div>{noCardsLeft}</div>
                {/* <VisitorWidgetFront card={card} /> */}
            </TiltedCard>
        </div>
    );
};

export const VisitorWidget = ({ card }: { card: Visitor }) => {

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
                backContent={<VisitorWidgetRevers card={card} />}
            >
                <VisitorWidgetFront card={card} />
            </TiltedCard>
        </div>
    );
};

const VisitorWidgetRevers = ({ card }: { card: Visitor }) => {
    return <div
        className="card-reverse"
        style={{ "--card-color": colorToCSSColor(Color.gold) } as CSSProperties}
    >
        <header className="card-reverse__header">
            {card.points > 0 && <span className="card-reverse__points">{card.points} pts</span>}
        </header>
        <CostDisplay isVertical={true} showGold={false} showZeroCounts={true} cost={card.cost} />
    </div>
}


const VisitorWidgetFront = ({ card }: { card: Visitor }) => {
    return <TiltedCardLayer depth={30} className="card-front__layer">
        {card.points > 0 && (
            <span className="card-front__points" aria-label={`${card.points} points`}>
                {card.points} pts
            </span>
        )}
        <CostDisplay isVertical={false} showGold={false} showZeroCounts={false} cost={card.cost} />
    </TiltedCardLayer>
}
