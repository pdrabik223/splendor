import { Card, Color } from "./engine/definitions";

const GemImageMapping = [
  { file: "dieter444-amethyst-7434256.jpg", color: Color.blue, level: 1 },
  { file: "didgeman-amethyst-602252.jpg", color: Color.blue, level: 2 },
  { file: "stux-amethyst-265347.jpg", color: Color.blue, level: 3 },

  { file: "dieter444-gemstone-3569938.jpg", color: Color.red, level: 1 },
  { file: "dieter444-citrine-7433765.jpg", color: Color.red, level: 2 },
  {
    file: "eclecticdesigns-ai-generated-9046658.jpg",
    color: Color.red,
    level: 3,
  },

  { file: "7924748-smoky-quartz-3129390.jpg", color: Color.white, level: 1 },
  { file: "eminens-crystal-2420244.jpg", color: Color.white, level: 2 },
  {
    file: "publicdomainpictures-crystals-17000.jpg",
    color: Color.white,
    level: 3,
  },

  { file: "2148742532.jpg", color: Color.brown, level: 1 },
  { file: "pexels-1138093-9037441.jpg", color: Color.brown, level: 2 },
  { file: "vitaliy-m-crystal-3787865.jpg", color: Color.brown, level: 3 },

  { file: "steinchen-amber-261134.jpg", color: Color.red, level: 1 },
  { file: "mylene2401-wall-8301882.jpg", color: Color.brown, level: 1 },
  { file: "angelsover-quartz-3339568.jpg", color: Color.white, level: 1 },

  {
    file: "aleksandr-buynitskiy-cOiEJ9aupbU-unsplash.jpg",
    color: Color.green,
    level: 1,
  },
  {
    file: "Rough_emerald_crystals_from_Panjshir_Valley_Afghanistan.jpg",
    color: Color.green,
    level: 2,
  },
  {
    file: "Rough_emerald_crystals_from_Panjshir_Valley_Afghanistan.jpg",
    color: Color.green,
    level: 3,
  },
];
export function getImage(card: Card): string {
  const filtered = GemImageMapping.filter(
    (val) => val.color == card.color && val.level == card.level,
  );
  return "gemImages/" + filtered[card.cost.hash() % filtered.length].file;
}
