import type { Card } from "./definitions";
import { GemBank } from "./gameState";
import type { Visitor } from "./visitor";

export class PlayerState {
    playerName: string = "noname";
    collectedCards: Card[] = [];
    collectedVisitors: Visitor[] = [];
    reservedCards: Card[] = [];
    colorBank = new GemBank();

    // getPoints -> number 
    // Can buy card -> (Card) -> bool
    // Buy card -> (Card) -> bool
    // Add Colors -> (coins)
    // reserve -> (Card)
}