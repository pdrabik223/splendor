import type { PlayerState } from "../engine/player"
import { CostDisplay } from "./CostDisplay"


export const PlayerInfoBar = ({ isVertical, props }: { isVertical: boolean, props: PlayerState }) => {

    if (isVertical)
        return <>
            {props.playerName}
            <CostDisplay showGold={true} isVertical={isVertical} cost={props.colorBank} showZeroCounts={true} />
        </>

    return <>{props.playerName}
        <CostDisplay showGold={true} isVertical={isVertical} cost={props.colorBank} showZeroCounts={true} />

    </>

}