import type { Card } from "./definitions";
import { ColorBank } from "./gameState";

export class PlayerState {
    collectedCards: Card[] = [];
    // collectedVisitors: Card[] = [];
    reservedCards: Card[] = [];
    colorBank = new ColorBank();

    // getPoints -> number 
    // Can buy card -> (Card) -> bool
    // Buy card -> (Card) -> bool
    // Add Colors -> (coins)
    // reserve -> (Card)
}