// deals.js — the data and the small functions for Part A.
// Works in the browser (loaded with a <script> tag) and in Node (require).

const deals = [
  { id: 1, title: "Hollow Knight", normalPrice: 14.99, salePrice: 7.49, store: "Steam" },
  { id: 2, title: "Stardew Valley", normalPrice: 13.99, salePrice: 13.99, store: "GOG" },
  { id: 3, title: "Celeste", normalPrice: 19.99, salePrice: 4.99, store: "Steam" },
  { id: 4, title: "Hades", normalPrice: 24.99, salePrice: 12.49, store: "Epic Games" },
  { id: 5, title: "Portal 2", normalPrice: 9.99, salePrice: 0.99, store: "Steam" },
  { id: 6, title: "Terraria", normalPrice: 9.99, salePrice: 9.99, store: "GOG" },
  { id: 7, title: "Disco Elysium", normalPrice: 39.99, salePrice: 9.99, store: "GOG" },
  { id: 8, title: "Cuphead", normalPrice: 19.99, salePrice: 14.99, store: "Steam" },
];

// A game is on sale when its sale price is lower than its normal price.
function isOnSale(game) {
  return game.salePrice < game.normalPrice;
}

// 1. Return only the games that are currently on sale.
function getGamesOnSale(games) {
  return games.filter(isOnSale);
}

// 2. Discount as a whole-number percentage (R100 -> R75 gives 25).
function getDiscountPercent(game) {
  if (!isOnSale(game)) {
    return 0; // not on sale, or bad data (sale price above normal)
  }
  const saving = game.normalPrice - game.salePrice;
  return Math.round((saving / game.normalPrice) * 100);
}

// The price a shopper pays today: sale price if on sale, otherwise normal price.
function getCurrentPrice(game) {
  return isOnSale(game) ? game.salePrice : game.normalPrice;
}

// 3. Find the cheapest game by current price. On a tie, the first one in the list wins.
function getCheapestGame(games) {
  if (games.length === 0) {
    return null;
  }
  let cheapest = games[0];
  for (const game of games) {
    if (getCurrentPrice(game) < getCurrentPrice(cheapest)) {
      cheapest = game;
    }
  }
  return cheapest;
}

// 4. Every game whose title contains the search word, ignoring capitalisation.
function searchGames(games, searchWord) {
  const word = searchWord.trim().toLowerCase();
  return games.filter((game) => game.title.toLowerCase().includes(word));
}

// Lets Node load this file; the browser simply ignores it.
if (typeof module !== "undefined") {
  module.exports = { deals, isOnSale, getGamesOnSale, getDiscountPercent, getCurrentPrice, getCheapestGame, searchGames };
}
