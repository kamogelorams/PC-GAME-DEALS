// part-a.js — prints the Part A results. Run with: node part-a.js
const { deals, getGamesOnSale, getDiscountPercent, getCheapestGame, searchGames } = require("./deals.js");

console.log("Games on sale:");
for (const game of getGamesOnSale(deals)) {
  console.log(`  ${game.title}: R${game.normalPrice} -> R${game.salePrice} (${getDiscountPercent(game)}% off)`);
}

console.log("\nDiscount check (R100 -> R75):", getDiscountPercent({ normalPrice: 100, salePrice: 75 }) + "%");

const cheapest = getCheapestGame(deals);
console.log(`\nCheapest game: ${cheapest.title}`);

console.log('\nSearch "hol":', searchGames(deals, "hol").map((g) => g.title));
console.log('Search "ZZZ":', searchGames(deals, "zzz").map((g) => g.title));
