// app.js — shows the deals on the page (Part B) with live search and a sale filter (Part C).

const searchBox = document.getElementById("search");
const saleOnlyBox = document.getElementById("sale-only");
const dealList = document.getElementById("deal-list");
const summary = document.getElementById("summary");

function formatRand(amount) {
  return "R" + amount.toFixed(2);
}

// Builds one <li> card for a game.
function createDealCard(game) {
  const card = document.createElement("li");
  card.className = "deal";

  const title = document.createElement("h2");
  title.textContent = game.title;
  card.appendChild(title);

  const store = document.createElement("p");
  store.className = "store";
  store.textContent = game.store;
  card.appendChild(store);

  const prices = document.createElement("p");
  prices.className = "prices";

  if (isOnSale(game)) {
    prices.innerHTML = `<span class="normal struck"></span> <span class="sale"></span>`;
    prices.querySelector(".normal").textContent = formatRand(game.normalPrice);
    prices.querySelector(".sale").textContent = formatRand(game.salePrice);

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = `ON SALE · ${getDiscountPercent(game)}% OFF`;
    card.appendChild(tag);
  } else {
    prices.innerHTML = `<span class="normal"></span>`;
    prices.querySelector(".normal").textContent = formatRand(game.normalPrice);
  }

  card.appendChild(prices);
  return card;
}

// Works out which games to show, then redraws the list.
function render() {
  let visibleGames = searchGames(deals, searchBox.value);

  if (saleOnlyBox.checked) {
    visibleGames = getGamesOnSale(visibleGames);
  }

  dealList.innerHTML = "";
  for (const game of visibleGames) {
    dealList.appendChild(createDealCard(game));
  }

  if (visibleGames.length === 0) {
    summary.textContent = "No games match your search.";
  } else {
    const cheapest = getCheapestGame(visibleGames);
    summary.textContent = `Showing ${visibleGames.length} of ${deals.length} games. Cheapest right now: ${cheapest.title} (${formatRand(getCurrentPrice(cheapest))}).`;
  }
}

searchBox.addEventListener("input", render);
saleOnlyBox.addEventListener("change", render);
render();
