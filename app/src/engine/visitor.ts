import { Cost } from "./definitions";

export class Visitor {

    points: number;
    cost: Cost;

    constructor(cost: Cost, points: number = 0) {

        this.points = points
        this.cost = cost
    }


    static fromJSON(json: {
        points: number, cost: {
            white?: number
            blue?: number
            green?: number
            red?: number
            brown?: number
        } | {
            white?: number
            blue?: number
            green?: number
            red?: number
            brown?: number
        }[]
    }) {
        const cost = Array.isArray(json.cost)
            ? json.cost.reduce<Cost>((total, part) => {
                total.white += part.white ?? 0
                total.blue += part.blue ?? 0
                total.green += part.green ?? 0
                total.red += part.red ?? 0
                total.brown += part.brown ?? 0
                return total
            }, new Cost())
            : new Cost(
                json.cost.white,
                json.cost.blue,
                json.cost.green,
                json.cost.red,
                json.cost.brown,
            )

        return new Visitor(
            cost,
            json.points
        );
    }
    getCostSum() {
        return this.cost.getSum()
    }

} 