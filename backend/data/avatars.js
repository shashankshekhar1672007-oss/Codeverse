const AVATAR_CATALOGUE = [
  { id: "explorer-01", tier: 1, name: "Astra Vega", price: 0 },
  { id: "explorer-02", tier: 2, name: "Orion Hale", price: 0 },
  { id: "explorer-03", tier: 3, name: "Lyra Solis", price: 120 },
  { id: "explorer-04", tier: 4, name: "Kael Zenith", price: 200 },
  { id: "explorer-05", tier: 5, name: "Nyx Vance", price: 320 },
  { id: "explorer-06", tier: 6, name: "Soren Valk", price: 480 },
  { id: "explorer-07", tier: 7, name: "Zara Kestrel", price: 680 },
  { id: "explorer-08", tier: 8, name: "Draven Thorne", price: 920 },
  { id: "explorer-09", tier: 9, name: "Vespera Nova", price: 1200 },
  { id: "explorer-10", tier: 10, name: "Aetherion Prime", price: 1500 },
];

const FREE_AVATAR_IDS = new Set(AVATAR_CATALOGUE.filter((a) => a.price === 0).map((a) => a.id));
const AVATAR_PRICE_BY_ID = new Map(AVATAR_CATALOGUE.map((a) => [a.id, a.price]));

module.exports = { AVATAR_CATALOGUE, FREE_AVATAR_IDS, AVATAR_PRICE_BY_ID };
