import type { PlayerState } from "../engine/player"
import { CardReversCostDisplay } from "./CostDisplay"


export const PlayerInfoBar = ({ isVertical, props }: { isVertical: boolean, props: PlayerState }) => {
    return (
        <div
            style={{
                containerType: "size",
                display: "flex",
                width: "100%",
                height: "100%",
                minWidth: "0",
                minHeight: "0",
                gap: "8px",
                padding: "8px"
            }}

            className={` ${isVertical ? "player-info-bar--vertical" : "player-info-bar--horizontal"}`}>
            <span style={{
                overflow: "hidden",
                fontWeight: 700,
                textOverflow: "ellipsis"
            }}> {props.playerName}</span>
            <CardReversCostDisplay showGold={true} isVertical={isVertical} cost={props.gemBank} showZeroCounts={true} />
        </div >
    );
}