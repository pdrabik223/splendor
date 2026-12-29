import { Gem } from "./definitions";
import type { GetGems } from "./moves";

export class GemBank {
  white: number = 0;
  blue: number = 0;
  green: number = 0;
  red: number = 0;
  brown: number = 0;
  gold: number = 0;

  hash(): number {
    // max number of the same color gems is 7
    // prices card requiring games of the same type requires 7

    return (
      this.white +
      this.blue * 8 +
      this.green * 8 ** 2 +
      this.red * 8 ** 3 +
      this.brown * 8 ** 4 +
      this.gold * 8 ** 5
    );
  }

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
    white?: number;
    blue?: number;
    green?: number;
    red?: number;
    brown?: number;
    gold?: number;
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
    return (
      this.white + this.blue + this.green + this.red + this.brown + this.gold
    );
  }

  setFromIndex(index: number, value: number): void {
    switch (index) {
      case 0:
        this.white = value;
        break;
      case 1:
        this.blue = value;
        break;
      case 2:
        this.green = value;
        break;
      case 3:
        this.red = value;
        break;
      case 4:
        this.brown = value;
        break;
      case 5:
        this.gold = value;
        break;
    }
    throw RangeError(`No such Gem exist, got: ${index}`);
  }
  set(gem: Gem, value: number): void {
    switch (gem) {
      case Gem.white:
        this.white = value;
        break;
      case Gem.blue:
        this.blue = value;
        break;
      case Gem.green:
        this.green = value;
        break;
      case Gem.red:
        this.red = value;
        break;
      case Gem.brown:
        this.brown = value;
        break;
      case Gem.gold:
        this.gold = value;
        break;
    }
    throw RangeError(`No such color exist, got: ${gem}`);
  }
  getFromIndex(index: number): number {
    switch (index) {
      case 0:
        return this.white;

      case 1:
        return this.blue;

      case 2:
        return this.green;

      case 3:
        return this.red;

      case 4:
        return this.brown;

      case 5:
        return this.gold;
    }
    throw RangeError(`No such Gem exist, got: ${index}`);
  }
  get(gem: Gem): number {
    switch (gem) {
      case Gem.white:
        return this.white;

      case Gem.blue:
        return this.blue;

      case Gem.green:
        return this.green;

      case Gem.red:
        return this.red;

      case Gem.brown:
        return this.brown;

      case Gem.gold:
        return this.gold;
    }
    throw RangeError(`No such Gem exist, got: ${gem}`);
  }

  static canBuy(price: GemBank, other: GemBank): boolean {
    // returns true if the `other` Gem Bank can pay the `price`
    // gold is only used in buying so `price` GemBank should have 0 gold

    if (price.gold != 0) throw Error("Price GemBank contains gold");

    const nonNegative = (val: number) => {
      return val < 0 ? 0 : val;
    };

    let differenceSum = 0;

    differenceSum += nonNegative(price.white - other.white);
    differenceSum += nonNegative(price.blue - other.blue);
    differenceSum += nonNegative(price.green - other.green);
    differenceSum += nonNegative(price.red - other.red);
    differenceSum += nonNegative(price.brown - other.brown);

    return differenceSum <= other.gold;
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

    if (
      [
        result.white,
        result.blue,
        result.green,
        result.red,
        result.brown,
        result.gold,
      ].some((a) => a < 0)
    )
      throw Error(
        "Invalid subtraction, one or more elements after operation is less than 0",
      );
    return result;
  }

  getGemMoves(maxGemsToTake: number = 3): GemBank[] {
    let getGemsMoves: GemBank[] = [];

    const gems = [this.white, this.blue, this.green, this.red, this.brown];

    if (maxGemsToTake == 0) return getGemsMoves;

    // in case that player wants to take 1 gem total
    // this happens when player already has 10 gems in his GemBank,
    // rules stipulate that he can not have more than 10
    for (let i = 0; i < gems.length; i++) {
      if (gems[i] > 1) {
        let move = new GemBank();
        move.setFromIndex(i, 1);
        getGemsMoves.push(move);
      }
    }

    if (maxGemsToTake == 1) return getGemsMoves;

    // player can take 2 gems from stack if stack contains at least 4 Gems
    // this is special case, in any other scenario player can not take
    // more than 1 gem of the same type
    for (let i = 0; i < gems.length; i++) {
      if (gems[i] > 4) {
        let move = new GemBank();
        move.setFromIndex(i, 2);
        getGemsMoves.push(move);
      }
    }

    // in case that player wants to take 2 gems total
    // this happens when player already has 10 gems in his GemBank,
    // rules stipulate that he can not have more than 10
    for (let i = 0; i < gems.length; i++) {
      if (gems[i] > 1) {
        for (let j = i; j < gems.length; j++) {
          if (gems[j] > 1) {
            let move = new GemBank();
            move.setFromIndex(i, 1);
            move.setFromIndex(j, 1);
            getGemsMoves.push(move);
          }
        }
      }
    }

    if (maxGemsToTake == 2) return getGemsMoves;

    // in case that player wants to take 3 gems total
    for (let i = 0; i < gems.length; i++) {
      if (gems[i] > 1) {
        for (let j = i; j < gems.length; j++) {
          if (gems[j] > 1) {
            for (let k = j; k < gems.length; k++) {
              if (gems[k] > 1) {
                let move = new GemBank();
                move.setFromIndex(i, 1);
                move.setFromIndex(j, 1);
                move.setFromIndex(k, 1);
                getGemsMoves.push(move);
              }
            }
          }
        }
      }
    }

    return getGemsMoves;
  }
}
