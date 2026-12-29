import { Gem, type Card } from "./definitions";
import { GemBank } from "./gameState";
import type { Visitor } from "./visitor";

export class PlayerState {
  playerName: string = "noname";
  playerColor: Gem = Gem.green;

  state: "playing" | "abandoned" | "notPLaying" = "notPLaying";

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

  countCardGems(): GemBank {
    let result = new GemBank();
    for (let card of this.collectedCards) {
      result.set(card.color, result.get(card.color) + 1);
    }
    return result;
  }
  // getPoints -> number
  // Can buy card -> (Card) -> bool
  // Buy card -> (Card) -> bool
  // Add Colors -> (coins)
  // reserve -> (Card)
}
