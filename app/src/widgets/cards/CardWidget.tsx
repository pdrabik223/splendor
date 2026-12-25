import { colorToCSSColor, type Card, } from "../../engine/definitions"
import TiltedCard, { TiltedCardLayer } from "../../../components/TiltedCard";
import type { CSSProperties } from "react";
import "./card.css";
import { CostDisplay } from "../CostDisplay";


export const CardStackWidget = ({ level, noCardsLeft }: { level: Number, noCardsLeft: Number }) => {
    if (level && noCardsLeft) {
    }
    return <>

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
        // backContent={<CardRevers card={card} />}
        >
            <div style={{ backgroundColor: "yellow" }}></div>
        </TiltedCard>
    </>
}

export const CardWidget = ({ card }: { card: Card }) => {

    return <>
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
}



const CardRevers = ({ card }: { card: Card }) => {

    return (
        <div
            className="card-reverse"
            style={{ "--card-color": colorToCSSColor(card.color) } as CSSProperties}
        >
            <header className="card-reverse__header">
                <span className="card-reverse__points">{card.points} pts</span>
            </header>
            <CostDisplay showGold={false} isVertical={true} cost={card.cost} showZeroCounts={true} />

        </div>
    );
}

const CardFront = ({ card }: { card: Card }) => {

    return (
        <TiltedCardLayer depth={30} className="card-front__layer">
            {card.points > 0 && (
                <span className="card-front__points" aria-label={`${card.points} points`}>
                    {card.points} pts
                </span>
            )}
            <CostDisplay showGold={false} isVertical={false} cost={card.cost} showZeroCounts={false} />
        </TiltedCardLayer>
    );
}





export const TransparentCard = ({ children, backContent }: { children: React.ReactNode, backContent: React.ReactNode }) => {

    return <>

        <TiltedCard
            // imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
            // imageFilter={imageFilters[card.color]}
            // axis="both"
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={8}
            scaleOnHover={1.24}
            glare={0.5}
            shadow={0.5}
            backContent={backContent}
            style={{ display: "flex", textAlign: "center", alignItems: "center" }}
        >
            {children}
            {/* <div style={{ backgroundColor: "yellow" }}></div> */}
        </TiltedCard>
    </>
}