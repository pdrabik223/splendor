import { Card } from "./definitions";
import { PlayerState } from "./player";
import { Visitor } from "./visitor";

export class GemBank {

    white: number = 0;
    blue: number = 0;
    green: number = 0;
    red: number = 0;
    brown: number = 0;
    gold: number = 0;

    constructor(
        white?: number,
        blue?: number,
        green?: number,
        red?: number,
        brown?: number,
        gold?: number,

    ) {
        this.white = white ?? 0;
        this.blue = blue ?? 0;
        this.green = green ?? 0;
        this.red = red ?? 0;
        this.brown = brown ?? 0;
        this.gold = gold ?? 0;

    }

    static fromJSON(json: {
        white?: number
        blue?: number
        green?: number
        red?: number
        brown?: number
        gold?: number

    }) {
        return new GemBank(
            json.white,
            json.blue,
            json.green,
            json.red,
            json.brown,
            json.gold,
        );

    }
    getSum() {
        return this.white + this.blue + this.green + this.red + this.brown + this.gold
    }

    static add(a: GemBank, b: GemBank): GemBank {
        var result = new GemBank();

        result.white = a.white + b.white;
        result.blue = a.blue + b.blue;
        result.green = a.green + b.green;
        result.red = a.red + b.red;
        result.brown = a.brown + b.brown;
        result.gold = a.gold + b.gold;

        return result;
    }

    static subtract(a: GemBank, b: GemBank): GemBank {
        var result = new GemBank();

        result.white = a.white - b.white;
        result.blue = a.blue - b.blue;
        result.green = a.green - b.green;
        result.red = a.red - b.red;
        result.brown = a.brown - b.brown;
        result.gold = a.gold - b.gold;

        if ([result.white
            , result.blue
            , result.green
            , result.red
            , result.brown
            , result.gold].some(a => a < 0))
            throw Error("Invalid subtraction, one or more elements after operation is less than 0")
        return result;
    }

}

export class GameState {
    lvl1Cards: Card[] = []
    lvl2Cards: Card[] = []
    lvl3Cards: Card[] = []
    visitors: Card[] = []

    players: PlayerState[] = [new PlayerState(), new PlayerState(), new PlayerState(), new PlayerState()];
    colorBank: GemBank = new GemBank(7, 7, 7, 7, 7, 5);

    static async LoadCardsFromMemory(): Promise<GameState> {

        var gameState = new GameState();
        await Promise.all([
            fetch("./cards.json").then(response => {
                if (!response.ok) {
                    throw new Error("Failed to load cards.json");
                }
                return response.json();
            }),
            fetch("./visitors.json").then(response => {
                if (!response.ok) {
                    throw new Error("Failed to load visitors.json");
                }
                return response.json();
            }),
        ])
            .then(([cardsJson, visitorsJson]) => {
                const cards = shuffleArray(cardsJson.map(Card.fromJSON));

                gameState.lvl1Cards = (cards.filter((item: Card) => item.level === 1));
                gameState.lvl2Cards = (cards.filter((item: Card) => item.level === 2));
                gameState.lvl3Cards = (cards.filter((item: Card) => item.level === 3));
                gameState.visitors = shuffleArray(visitorsJson.map(Visitor.fromJSON));
            })
            .catch(error => { throw new Error(`Failed to load Cards, ${error.toString()}`) });

        return gameState;
    }
}

function shuffleArray(array: any[]): any[] {
    let result: any[] = array;
    let noShuffles: number = array.length;


    for (let elem = 0; elem < noShuffles; elem++) {
        let r1 = Math.floor(Math.random() * result.length)
        let r2 = Math.floor(Math.random() * result.length)

        console.log(r1)
        console.log(r2)
        let a = result[r1];
        result[r1] = result[r2];
        result[r2] = a;
    }
    console.log(array)
    return result
}