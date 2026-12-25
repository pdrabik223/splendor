import type { Card } from "./definitions";
import { GemBank } from "./gameState";
import type { Visitor } from "./visitor";

export class PlayerState {
    playerName: string = "noname";
    collectedCards: Card[] = [];
    collectedVisitors: Visitor[] = [];
    reservedCards: Card[] = [];
    gemBank = new GemBank();

    getPoints(): number {
        let sum = this.collectedCards.reduce((sum, item) => sum + item.points, 0);
        sum += this.collectedVisitors.reduce((sum, item) => sum + item.points, 0);
        return sum;
    }

    
    addGems(newGems: GemBank) {
        this.gemBank = GemBank.add(this.gemBank, newGems);
    }
    // getPoints -> number 
    // Can buy card -> (Card) -> bool
    // Buy card -> (Card) -> bool
    // Add Colors -> (coins)
    // reserve -> (Card)
}