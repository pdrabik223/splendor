import { Card, Color } from "./engine/definitions";

const GemImageMapping = [
  { file: "didgeman-amethyst-602252.jpg", color: Color.blue, level: 1 },
  { file: "dieter444-citrine-7433765.jpg", color: Color.red, level: 1 },
  { file: "eminens-crystal-2420244.jpg", color: Color.white, level: 1 },
  {
    file: "publicdomainpictures-crystals-17000.jpg",
    color: Color.white,
    level: 1,
  },
  { file: "7924748-smoky-quartz-3129390.jpg", color: Color.white, level: 1 },
  { file: "vitaliy-m-crystal-3787865.jpg", color: Color.brown, level: 1 },
  { file: "steinchen-amber-261134.jpg", color: Color.red, level: 1 },
  { file: "mylene2401-wall-8301882.jpg", color: Color.green, level: 1 },
  { file: "angelsover-quartz-3339568.jpg", color: Color.white, level: 1 },
];
export function getImage(card: Card): string {
  const filtered = GemImageMapping.filter((val) => val.color == card.color);
  return "gemImages/" + filtered[card.cost.hash() % filtered.length].file;
}
