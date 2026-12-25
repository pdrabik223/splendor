import { GemBank } from "./gameState";

export const Color = {
    white: "white",
    blue: "blue",
    green: "green",
    red: "red",
    brown: "brown",
    gold: "gold",
}

export type Color = (typeof Color)[keyof typeof Color]

export const stringToColor = (text: string): Color => {
    switch (text) {
        case "white": return Color.white;
        case "blue": return Color.blue;
        case "green": return Color.green;
        case "red": return Color.red;
        case "brown": return Color.brown;
        case "gold": return Color.gold;
    }
    throw RangeError(`No such color exist, got: ${text}`)
}

export const colorToCSSColor = (color: Color): string => {
    switch (color) {
        case Color.white: return "#7ed0ff"; // Warm porcelain
        case Color.blue: return "#456B91"; // Deep muted blue
        case Color.green: return "#587B58"; // Earthy botanical green
        case Color.red: return "#B65B50"; // Muted brick red
        case Color.brown: return "#866044"; // Chestnut brown
        case Color.gold: return "#E0AA24"; // Rich standout gold}
        default: return "#FF0000";
    }
}

export const colorToCSSColorLight = (color: Color): string => {
    switch (color) {
        case Color.white: return "#c2e7fc"; // Warm porcelain
        case Color.blue: return "#86a9cf"; // Deep muted blue
        case Color.green: return "#88b888"; // Earthy botanical green
        case Color.red: return "#e39c93"; // Muted brick red
        case Color.brown: return "#cfa98e"; // Chestnut brown
        case Color.gold: return "#dbcca6"; // Rich standout gold}
        default: return "#FF0000";
    }
}

export class Card {
    color: Color;
    points: number;
    level: number;
    cost: GemBank;

    constructor(color: Color, cost: GemBank, points: number = 0, level: number = 1) {
        this.color = color
        this.points = points
        this.level = level
        this.cost = cost
    }


    static fromJSON(json: {
        color: string, level: number, points: number, cost: {
            white?: number
            blue?: number
            green?: number
            red?: number
            brown?: number
            gold?: number
        } | {
            white?: number
            blue?: number
            green?: number
            red?: number
            brown?: number
            gold?: number
        }[]
    }) {
        const cost = Array.isArray(json.cost)
            ? json.cost.reduce<GemBank>((total, part) => {
                total.white += part.white ?? 0
                total.blue += part.blue ?? 0
                total.green += part.green ?? 0
                total.red += part.red ?? 0
                total.brown += part.brown ?? 0
                total.gold += part.gold ?? 0
                return total
            }, new GemBank())
            : new GemBank(
                json.cost.white,
                json.cost.blue,
                json.cost.green,
                json.cost.red,
                json.cost.brown,
            )

        return new Card(
            stringToColor(json.color),
            cost,
            json.points, json.level
        );
    }
    getCostSum() {
        return this.cost.getSum()

    }

} 