import type { PlayerState } from "../engine/player"
import { CostDisplay } from "./CostDisplay"


export const PlayerInfoBar = ({ isVertical, props }: { isVertical: boolean, props: PlayerState }) => {
    return (
        <div className={`player-info-bar ${isVertical ? "player-info-bar--vertical" : "player-info-bar--horizontal"}`}>
            <span className="player-info-bar__name">{props.playerName}</span>
            <CostDisplay showGold={true} isVertical={isVertical} cost={props.gemBank} showZeroCounts={true} />
        </div>
    );
}