import { Card, Gem } from "./definitions";
import { GemBank } from "./gemBank";
import { BuyCard, GetGems, ReserveCard } from "./moves";
import { PlayerState } from "./player";
import { Visitor } from "./visitor";

export class GameState {
  lvl1Cards: Card[] = [];
  lvl2Cards: Card[] = [];
  lvl3Cards: Card[] = [];
  visitors: Card[] = [];

  // game can be played in by  2,3 or 4 players
  // when it's played by 2 gemBank should be initiated with 5 gems each, and 3 gold
  // there's some more changes, but fuck it
  players: PlayerState[] = [
    new PlayerState(),
    new PlayerState(),
    new PlayerState(),
    new PlayerState(),
  ];

  gemBank: GemBank = new GemBank(7, 7, 7, 7, 7, 5);

  gameIteration: number = 0;
  currentPlayer: number = 0;

  static async LoadCardsFromMemory(): Promise<GameState> {
    var gameState = new GameState();
    await Promise.all([
      fetch("./cards.json").then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load cards.json");
        }
        return response.json();
      }),
      fetch("./visitors.json").then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load visitors.json");
        }
        return response.json();
      }),
    ])
      .then(([cardsJson, visitorsJson]) => {
        const cards = shuffleArray(cardsJson.map(Card.fromJSON));

        gameState.lvl1Cards = cards.filter((item: Card) => item.level === 1);
        gameState.lvl2Cards = cards.filter((item: Card) => item.level === 2);
        gameState.lvl3Cards = cards.filter((item: Card) => item.level === 3);
        gameState.visitors = shuffleArray(visitorsJson.map(Visitor.fromJSON));
      })
      .catch((error) => {
        throw new Error(`Failed to load Cards, ${error.toString()}`);
      });

    return gameState;
  }

  getPlayerById(playerID: number | string) {
    var player: PlayerState;

    if (typeof playerID === "number") {
      player = this.players[playerID];
    } else if (typeof playerID === "string") {
      var filtered = this.players.filter((val) => val.playerName == playerID);
      if (filtered.length == 0) throw Error(`Unknown player name: ${playerID}`);
      if (filtered.length > 1)
        throw Error(`Multiple players have the same name: ${playerID}`);
      player = filtered[0];
    } else {
      throw Error(`Player not found by id: ${playerID}`);
    }
    return player;
  }

  getReserveCardMoves(player: PlayerState) {
    let reserveCardMoves: ReserveCard[] = [];

    // player can not have more than 3 reserved cards
    if (player.reservedCards.length > 3) return reserveCardMoves;

    // when reserving card, user is granted 1 gold
    // this is the only way to get gold
    for (let card of this.lvl1Cards) {
      reserveCardMoves.push(
        new ReserveCard(
          this,
          player.playerName,
          card,
          player.gemBank.getSum() < 10 && this.gemBank.gold > 0,
        ),
      );
    }
    for (let card of this.lvl2Cards) {
      reserveCardMoves.push(
        new ReserveCard(
          this,
          player.playerName,
          card,
          player.gemBank.getSum() < 10 && this.gemBank.gold > 0,
        ),
      );
    }
    for (let card of this.lvl3Cards) {
      reserveCardMoves.push(
        new ReserveCard(
          this,
          player.playerName,
          card,
          player.gemBank.getSum() < 10 && this.gemBank.gold > 0,
        ),
      );
    }
    return reserveCardMoves;
  }

  getTableCards(): Card[][] {
    return [
      this.lvl1Cards.slice(0, 4),
      this.lvl2Cards.slice(0, 4),
      this.lvl3Cards.slice(0, 4),
    ];
  }

  getBuyCardMoves(player: PlayerState) {
    let buyCardMoves: BuyCard[] = [];

    // player buys cards with his gems
    // every card in collection, acts as additional gem of it's type
    // Gold can be used in place of any gem

    // Cards can be bought from board or from player's reserved cards pool
    // or directly from the board
    for (let card of player.reservedCards.concat(...this.getTableCards())) {
      if (
        GemBank.canBuy(
          card.cost,
          GemBank.add(player.countCardGems(), player.gemBank),
        )
      ) {
        buyCardMoves.push(new BuyCard(this, player.playerName, card));
      }
    }
    return buyCardMoves;
  }

  getMovesForPlayer(playerID: number | string) {
    const player = this.getPlayerById(playerID);

    let getGemsMoves: GetGems[] = [];
    let gemBanks = this.gemBank.getGemMoves(10 - player.gemBank.getSum());

    for (let bank of gemBanks) {
      getGemsMoves.push(new GetGems(this, player.playerName, bank));
    }

    return [
      getGemsMoves,
      this.getBuyCardMoves(player),
      this.getReserveCardMoves(player),
    ];
  }
}
function shuffleArray(array: any[]): any[] {
  let result: any[] = array;
  let noShuffles: number = array.length;

  for (let elem = 0; elem < noShuffles; elem++) {
    let r1 = Math.floor(Math.random() * result.length);
    let r2 = Math.floor(Math.random() * result.length);

    let a = result[r1];
    result[r1] = result[r2];
    result[r2] = a;
  }
  return result;
}
export { GemBank };
