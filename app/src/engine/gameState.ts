import type { Card } from "./definitions";
import type { PlayerState } from "./player";

export class ColorBank {

    white: number = 0;
    blue: number = 0;
    green: number = 0;
    red: number = 0;
    brown: number = 0;
    gold: number = 0;
}

export class GameState {
    cards: Card[] = []
    players: PlayerState[] = [];
    ColorBank: ColorBank = new ColorBank();

}