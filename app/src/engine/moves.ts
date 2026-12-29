import type { Card } from "./definitions";
import type { GameState, GemBank } from "./gameState";

const MoveType = {
  none: "none",
  skip: "skip",
  abandon: "abandon",
  buyCard: "buyCard",
  reserveCard: "reserveCard",
  getGems: "getGems",
};

type MoveType = (typeof MoveType)[keyof typeof MoveType];

export class GameMove {
  originalBoardState: GameState;
  type: MoveType = MoveType.none;
  playerName: string = "unknown";
  constructor(gameState: GameState, playerName: string) {
    this.originalBoardState = gameState;
    this.playerName = playerName;
  }
}

export class SkipTurn extends GameMove {
  type = MoveType.skip;

  constructor(gameState: GameState, playerName: string) {
    super(gameState, playerName);
  }
}

export class AbandonGame extends GameMove {
  type = MoveType.abandon;

  constructor(gameState: GameState, playerName: string) {
    super(gameState, playerName);
  }
}

export class BuyCard extends GameMove {
  type = MoveType.buyCard;
  cardBought: Card;

  constructor(gameState: GameState, playerName: string, cardBought: Card) {
    super(gameState, playerName);
    this.cardBought = cardBought;
  }
}

export class ReserveCard extends GameMove {
  type = MoveType.reserveCard;
  cardReserved: Card;
  getGold: boolean;

  constructor(
    gameState: GameState,
    playerName: string,
    cardReserved: Card,
    getGold: boolean,
  ) {
    super(gameState, playerName);
    this.cardReserved = cardReserved;
    this.getGold = getGold;
  }
}

export class GetGems extends GameMove {
  type = MoveType.getGems;
  gems: GemBank;

  constructor(gameState: GameState, playerName: string, gems: GemBank) {
    super(gameState, playerName);
    this.gems = gems;
  }
}
