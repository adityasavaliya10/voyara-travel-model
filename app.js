/* Voyara is a portfolio demo. These values are deliberately illustrative. */
const DESTINATIONS = [
  {
    id: "goa", name: "Goa", region: "WEST INDIA", category: "coast", label: "COASTAL ESCAPE",
    tagline: "Beach mornings, lively evenings.", description: "An easygoing mix of beaches, food and open-air days.",
    colors: ["#ffb68c", "#be6c72"], symbol: "☼",
    transit: 6800, lodging: 4200, meals: 1150, local: 1400, activities: 2300, hours: 10,
    comfort: 78, experiences: 94, family: 78, crowd: "Lively",
    season: [88, 85, 78, 68, 55, 47, 45, 49, 63, 75, 85, 88],
    days: ["Walk through a colourful old town", "Explore beaches and coastal food", "Keep a relaxed day for markets and sunsets"]
  },
  {
    id: "udaipur", name: "Udaipur", region: "RAJASTHAN", category: "culture", label: "LAKESIDE RETREAT",
    tagline: "Lake views and slower days.", description: "A calm city break with architecture and scenic evenings.",
    colors: ["#9bc7ca", "#315d7d"], symbol: "◈",
    transit: 3500, lodging: 4300, meals: 1100, local: 1100, activities: 1550, hours: 7,
    comfort: 91, experiences: 81, family: 88, crowd: "Moderate",
    season: [88, 86, 79, 65, 52, 54, 61, 66, 78, 87, 93, 91],
    days: ["Explore the old city and lakefront", "Discover palaces and local crafts", "Take an unhurried scenic evening"]
  },
  {
    id: "jaipur", name: "Jaipur", region: "RAJASTHAN", category: "culture", label: "CITY OF COLOUR",
    tagline: "Palaces, bazaars and stories.", description: "A high-energy cultural escape with plenty to see.",
    colors: ["#ffb79d", "#ad5857"], symbol: "✧",
    transit: 4700, lodging: 3500, meals: 1000, local: 1150, activities: 1700, hours: 8,
    comfort: 83, experiences: 87, family: 84, crowd: "Lively",
    season: [89, 87, 78, 61, 48, 48, 61, 68, 77, 87, 92, 91],
    days: ["Visit historic architecture", "Try local food and bazaars", "Choose a museum or a nearby viewpoint"]
  },
  {
    id: "manali", name: "Manali", region: "HIMACHAL PRADESH", category: "nature", label: "MOUNTAIN DAYS",
    tagline: "A little closer to the sky.", description: "Longer journeys, mountain scenery and outdoor time.",
    colors: ["#90c6cf", "#356d79"], symbol: "△",
    transit: 8700, lodging: 3800, meals: 1050, local: 1550, activities: 2350, hours: 17,
    comfort: 68, experiences: 95, family: 70, crowd: "Variable",
    season: [52, 58, 73, 81, 89, 86, 61, 58, 78, 85, 74, 57],
    days: ["Explore mountain cafés and viewpoints", "Choose a suitable outdoor activity", "Slow down with a scenic valley day"]
  },
  {
    id: "kochi", name: "Kochi", region: "KERALA", category: "coast", label: "COAST & CULTURE",
    tagline: "Culture by the water.", description: "Heritage streets, coastal flavours and quieter discoveries.",
    colors: ["#b0d4a5", "#417f76"], symbol: "✺",
    transit: 7900, lodging: 3350, meals: 1120, local: 1300, activities: 1800, hours: 13,
    comfort: 82, experiences: 84, family: 85, crowd: "Moderate",
    season: [86, 85, 79, 68, 56, 48, 46, 50, 63, 77, 88, 90],
    days: ["Explore heritage neighbourhoods", "Taste coastal food and visit local shops", "Spend a day around the waterfront"]
  },
  {
    id: "rishikesh", name: "Rishikesh", region: "UTTARAKHAND", category: "nature", label: "RIVERSIDE RESET",
    tagline: "Breathe a little deeper.", description: "Riverside cafés, wellness and optional adventure.",
    colors: ["#a9cfc1", "#4c8c87"], symbol: "≈",
    transit: 7600, lodging: 2600, meals: 890, local: 850, activities: 1800, hours: 14,
    comfort: 70, experiences: 81, family: 76, crowd: "Variable",
    season: [59, 66, 81, 88, 84, 69, 49, 51, 71, 85, 83, 66],
    days: ["Explore the riverside", "Choose a wellness or outdoor activity", "Spend a relaxed day with cafés and views"]
  },
  {
    id: "hampi", name: "Hampi", region: "KARNATAKA", category: "culture", label: "ANCIENT LANDSCAPES",
    tagline: "History in every direction.", description: "Remarkable ruins and dramatic open landscapes.",
    colors: ["#edbd88", "#9e6d5f"], symbol: "♜",
    transit: 6300, lodging: 2700, meals: 850, local: 1000, activities: 1300, hours: 12,
    comfort: 67, experiences: 88, family: 70, crowd: "Calmer",
    season: [83, 82, 71, 58, 50, 45, 48, 52, 67, 83, 88, 87],
    days: ["Discover heritage sites", "Explore rocky viewpoints", "Spend an easy day with local food"]
  },
  {
    id: "darjeeling", name: "Darjeeling", region: "WEST BENGAL", category: "nature", label: "HILLSIDE ESCAPE",
    tagline: "Tea hills and misty views.", description: "A scenic hillside trip for quiet mornings and views.",
    colors: ["#b7ceae", "#648d8a"], symbol: "☾",
    transit: 10900, lodging: 3450, meals: 1020, local: 1450, activities: 1750, hours: 19,
    comfort: 76, experiences: 85, family: 78, crowd: "Moderate",
    season: [65, 70, 79, 88, 87, 60, 48, 47, 66, 88, 84, 70],
    days: ["Enjoy hillside viewpoints", "Explore tea culture and local streets", "Take a flexible day for changing conditions"]
  }
];

const ORIGIN_FACTOR = { Surat: 1, Ahmedabad: .95, Mumbai: .9, Delhi: 1.16, Bengaluru: 1.21 };
const MODE = {
  balanced: { price: 1, time: 1, label: "best available option" },
  train: { price: .76, time: 1.45, label: "train focused" },
  flight: { price: 1.48, time: .68, label: "flight focused" },
  road: { price: .92, time: 1.28, label: "road focused" }
};
const COLORS = ["#a8cc8f", "#e5ac80", "#7fc4bb", "#879dbb", "#e0cf8e", "#85968b"];
const $ = (id) => document.getElementById(id);
// Format all display amounts in hundreds; calculations retain their full precision.
const rupees = (number) => "₹" + (Math.round(number / 100) * 100).toLocaleString("en-IN");
const ids = DESTINATIONS.map((destination) => destination.id);
const storageKey = "voyara-project-settings-v1";
const defaults = { origin: "Surat", month: 10, nights: 4, mode: "balanced", adults: 2, children: 0, budget: 75000, priority: "balanced", filter: "all", search: "", selected: ["goa", "udaipur", "jaipur"], itinerary: "goa" };

function readStoredState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!saved || typeof saved !== "object") return { ...defaults, selected: [...defaults.selected] };
    const validSelected = Array.isArray(saved.selected) ? [...new Set(saved.selected.filter((id) => ids.includes(id)))].slice(0, 3) : [...defaults.selected];
    return {
      ...defaults, origin: Object.hasOwn(ORIGIN_FACTOR, saved.origin) ? saved.origin : defaults.origin,
      month: Number.isInteger(saved.month) && saved.month >= 0 && saved.month <= 11 ? saved.month : defaults.month,
      nights: [2, 3, 4, 5, 6, 7, 10].includes(saved.nights) ? saved.nights : defaults.nights,
      mode: Object.hasOwn(MODE, saved.mode) ? saved.mode : defaults.mode,
      adults: Number.isInteger(saved.adults) && saved.adults >= 1 && saved.adults <= 6 ? saved.adults : defaults.adults,
      children: Number.isInteger(saved.children) && saved.children >= 0 && saved.children <= 4 ? saved.children : defaults.children,
      budget: Number.isInteger(saved.budget) && saved.budget >= 15000 && saved.budget <= 250000 ? saved.budget : defaults.budget,
      priority: ["balanced", "value", "comfort", "adventure"].includes(saved.priority) ? saved.priority : defaults.priority,
      selected: validSelected.length ? validSelected : [...defaults.selected],
      itinerary: ids.includes(saved.itinerary) ? saved.itinerary : defaults.itinerary
    };
  } catch { return { ...defaults, selected: [...defaults.selected] }; }
}

let state = readStoredState();
let toastTimer;
function save() {
  try {
    const { origin, month, nights, mode, adults, children, budget, priority, selected, itinerary } = state;
    localStorage.setItem(storageKey, JSON.stringify({ origin, month, nights, mode, adults, children, budget, priority, selected, itinerary }));
  } catch { /* The project continues to work when browser storage is unavailable. */ }
}

function estimate(destination) {
  const adultEquivalents = state.adults + state.children * .65;
  const rooms = Math.max(1, Math.ceil((state.adults + state.children) / 2));
  const seasonMultiplier = 1 + (destination.season[state.month] - 75) * .003;
  const transit = destination.transit * adultEquivalents * ORIGIN_FACTOR[state.origin] * MODE[state.mode].price * seasonMultiplier;
  const stay = destination.lodging * rooms * state.nights * seasonMultiplier;
  const food = destination.meals * adultEquivalents * (state.nights + 1);
  const local = destination.local * state.nights * (1 + Math.max(0, state.adults + state.children - 2) * .2);
  const activities = destination.activities * adultEquivalents;
  const contingency = (transit + stay + food + local + activities) * .1;
  const total = transit + stay + food + local + activities + contingency;
  const journeyHours = Math.max(2, Math.round(destination.hours * MODE[state.mode].time * ORIGIN_FACTOR[state.origin]));
  return { transit, stay, food, local, activities, contingency, total, journeyHours };
}

function fitScore(destination, estimateResult) {
  const affordability = Math.max(0, Math.min(100, state.budget / estimateResult.total * 78));
  const travelEase = Math.max(20, 108 - estimateResult.journeyHours * 3.7);
  const seasonFit = destination.season[state.month];
  let score;
  switch (state.priority) {
    case "value": score = affordability * .65 + travelEase * .13 + seasonFit * .12 + destination.experiences * .1; break;
    case "comfort": score = destination.comfort * .47 + destination.family * .15 + affordability * .18 + travelEase * .12 + seasonFit * .08; break;
    case "adventure": score = destination.experiences * .48 + seasonFit * .18 + travelEase * .13 + affordability * .13 + destination.comfort * .08; break;
    default: score = affordability * .29 + destination.experiences * .22 + destination.comfort * .17 + seasonFit * .16 + travelEase * .16;
  }
  if (estimateResult.total > state.budget) score -= Math.min(28, (estimateResult.total / state.budget - 1) * 25);
  return Math.round(score);
}

function rankedDestinations() {
  return DESTINATIONS.map((destination) => ({ destination, cost: estimate(destination) }))
    .sort((a, b) => fitScore(b.destination, b.cost) - fitScore(a.destination, a.cost));
}

function syncControls() {
  for (const id of ["origin", "month", "nights", "mode", "adults", "children", "budget"]) $(id).value = state[id];
  $("budget-output").textContent = rupees(state.budget);
  $("budget").style.setProperty("--range", ((state.budget - 15000) / 235000 * 100) + "%");
  $("result-travellers").textContent = (state.adults + state.children) + " traveller" + (state.adults + state.children === 1 ? "" : "s");
  $("result-nights").textContent = state.nights + " nights";
  document.querySelectorAll("[data-priority]").forEach((button) => {
    const active = button.dataset.priority === state.priority;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-filter]").forEach((button) => {
    const active = button.dataset.filter === state.filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderSummary(ranked) {
  const reachable = ranked.filter(({ cost }) => cost.total <= state.budget).length;
  $("result-in-reach").textContent = reachable;
  $("result-lowest").textContent = rupees(Math.min(...ranked.map(({ cost }) => cost.total)));
  const winner = ranked[0];
  const text = reachable
    ? "<strong>" + winner.destination.name + "</strong> leads based on your priorities. " + reachable + " sample trip" + (reachable === 1 ? " is" : "s are") + " inside your budget."
    : "Your current choices exceed the sample budget. Try fewer nights, a different travel option or a higher budget.";
  $("result-highlight").innerHTML = '<span class="tiny-star">✦</span><p>' + text + "</p>";
}

function destinationCard(destination, cost, index) {
  const selected = state.selected.includes(destination.id);
  const remaining = state.budget - cost.total;
  return `<article class="destination-card">
    <div class="destination-art" style="--c1:${destination.colors[0]};--c2:${destination.colors[1]}">
      <span class="art-index">DESTINATION / ${String(index + 1).padStart(2, "0")}</span><span class="art-moon"></span><span class="art-hill"></span>
      <span class="art-symbol" aria-hidden="true">${destination.symbol}</span><span class="art-region">${destination.region}</span>
    </div>
    <div class="destination-body"><span class="destination-type">${destination.label}</span><h3>${destination.name}</h3><p>${destination.tagline}</p>
      <div class="destination-stats"><div><span>GROUP TRIP FROM</span><strong>${rupees(cost.total)}</strong><small>${state.nights} nights · sample total</small></div>
        <span class="fit-tag ${remaining < 0 ? "over" : ""}">${remaining >= 0 ? "WITHIN BUDGET" : "OVER BUDGET"}</span></div>
      <button type="button" class="compare-add ${selected ? "selected" : ""}" data-destination="${destination.id}" aria-pressed="${selected}">${selected ? "✓ Added to compare" : "+ Add to compare"}</button>
    </div>
  </article>`;
}

function renderDestinations(ranked) {
  const query = state.search.trim().toLowerCase();
  const visible = ranked.filter(({ destination }) => (state.filter === "all" || destination.category === state.filter)
    && (!query || (destination.name + " " + destination.region + " " + destination.label).toLowerCase().includes(query)));
  $("destination-grid").innerHTML = visible.map(({ destination, cost }, index) => destinationCard(destination, cost, index)).join("");
  $("empty-results").hidden = visible.length > 0;
}

function scoreDisplay(value) {
  return `<span class="score-line" aria-hidden="true"><i style="width:${value}%"></i></span>${value}/100`;
}

function tableRow(label, destinations, renderValue) {
  return `<tr><td>${label}</td>${destinations.map(renderValue).map((value) => `<td>${value}</td>`).join("")}</tr>`;
}

function renderComparison() {
  const selected = state.selected.map((id) => DESTINATIONS.find((destination) => destination.id === id));
  const ranked = selected.map((destination) => ({ destination, cost: estimate(destination) }))
    .sort((a, b) => fitScore(b.destination, b.cost) - fitScore(a.destination, a.cost));
  $("compare-selected").innerHTML = selected.map((destination) => `<span class="selected-chip">${destination.name}<button type="button" data-remove="${destination.id}" aria-label="Remove ${destination.name} from comparison">×</button></span>`).join("");
  $("comparison-table").querySelector("thead").innerHTML = `<tr><th scope="col">THE DETAILS</th>${ranked.map(({ destination }, index) => `<th scope="col">${destination.name}${index === 0 ? '<span class="table-sub table-best">BEST FIT FOR YOUR PRIORITIES</span>' : ""}</th>`).join("")}</tr>`;
  $("comparison-table").querySelector("tbody").innerHTML = [
    tableRow("Estimated total", ranked, ({ cost }) => rupees(cost.total)),
    tableRow("Budget fit", ranked, ({ cost }) => cost.total <= state.budget
      ? `<span class="table-best">${rupees(state.budget - cost.total)} left</span>`
      : `${rupees(cost.total - state.budget)} above`),
    tableRow("Travel there and back", ranked, ({ cost }) => rupees(cost.transit)),
    tableRow("Accommodation", ranked, ({ cost }) => rupees(cost.stay)),
    tableRow("Food & drinks", ranked, ({ cost }) => rupees(cost.food)),
    tableRow("Local travel", ranked, ({ cost }) => rupees(cost.local)),
    tableRow("Activities", ranked, ({ cost }) => rupees(cost.activities)),
    tableRow("10% contingency", ranked, ({ cost }) => rupees(cost.contingency)),
    tableRow("Journey time · sample", ranked, ({ cost }) => cost.journeyHours + " hours"),
    tableRow("Season fit · sample", ranked, ({ destination }) => scoreDisplay(destination.season[state.month])),
    tableRow("Comfort fit · sample", ranked, ({ destination }) => scoreDisplay(destination.comfort)),
    tableRow("Experience fit · sample", ranked, ({ destination }) => scoreDisplay(destination.experiences)),
    tableRow("Group fit · sample", ranked, ({ destination }) => scoreDisplay(destination.family)),
    tableRow("Crowd feel · sample", ranked, ({ destination }) => destination.crowd)
  ].join("");
  const winner = ranked[0], name = winner.destination.name;
  const messages = {
    balanced: "balances cost, season, travel time, comfort and experiences",
    value: "offers the strongest budget fit for your selected places",
    comfort: "scores highest on comfort when your trip budget and journey are included",
    adventure: "brings the strongest experience score for your chosen trip"
  };
  $("compare-insight").innerHTML = `<span class="insight-symbol">✦</span><div><strong>${name} is your best match</strong><p>Based on this demo's sample assumptions, ${name} ${messages[state.priority]}. Its estimated total is ${rupees(winner.cost.total)} for your group. These are concept scores, not verified travel recommendations.</p></div>`;
}

function renderTripSheet() {
  const destination = DESTINATIONS.find((item) => item.id === state.itinerary) || DESTINATIONS[0];
  const cost = estimate(destination);
  const categories = [
    ["Travel", cost.transit], ["Stay", cost.stay], ["Food", cost.food],
    ["Local", cost.local], ["Activities", cost.activities], ["Backup", cost.contingency]
  ];
  $("sheet-category").textContent = destination.label;
  $("sheet-title").textContent = destination.name;
  $("sheet-subtitle").textContent = destination.description;
  $("sheet-total").textContent = rupees(cost.total);
  const fit = cost.total <= state.budget;
  $("sheet-fit").textContent = fit ? rupees(state.budget - cost.total) + " to spare" : rupees(cost.total - state.budget) + " over budget";
  $("sheet-fit").classList.toggle("over", !fit);
  $("cost-rail").innerHTML = categories.map(([label, number], index) => `<i style="width:${number / cost.total * 100}%;background:${COLORS[index]}" title="${label}: ${rupees(number)}"></i>`).join("");
  $("cost-legend").innerHTML = categories.map(([label, number], index) => `<span><b style="background:${COLORS[index]}"></b>${label}: ${rupees(number)}</span>`).join("");
  $("sample-day-list").innerHTML = destination.days.map((day, index) => `<div class="day-item"><span>${String(index + 1).padStart(2, "0")}</span><p>${day}</p></div>`).join("");
}

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 3000);
}

function render() {
  save();
  syncControls();
  const ranked = rankedDestinations();
  renderSummary(ranked);
  renderDestinations(ranked);
  renderComparison();
  renderTripSheet();
}

function initialize() {
  $("year").textContent = new Date().getFullYear();
  $("itinerary-destination").innerHTML = DESTINATIONS.map((destination) => `<option value="${destination.id}">${destination.name}</option>`).join("");
  $("itinerary-destination").value = state.itinerary;
  $("search").value = state.search;
  ["origin", "month", "nights", "mode", "adults", "children"].forEach((id) => $(id).addEventListener("change", (event) => {
    state[id] = ["month", "nights", "adults", "children"].includes(id) ? Number(event.target.value) : event.target.value;
    render();
  }));
  $("budget").addEventListener("input", (event) => { state.budget = Number(event.target.value); render(); });
  $("priority-options").addEventListener("click", (event) => {
    const button = event.target.closest("[data-priority]");
    if (!button) return;
    state.priority = button.dataset.priority;
    render();
  });
  document.querySelector(".filter-group").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    render();
  });
  $("search").addEventListener("input", (event) => { state.search = event.target.value; renderDestinations(rankedDestinations()); });
  $("destination-grid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-destination]");
    if (!button) return;
    const id = button.dataset.destination;
    if (state.selected.includes(id)) {
      if (state.selected.length === 1) { showToast("Keep at least one destination in the comparison."); return; }
      state.selected = state.selected.filter((item) => item !== id);
    }
    else if (state.selected.length === 3) { showToast("You can compare up to 3 destinations. Remove one first."); return; }
    else state.selected.push(id);
    render();
  });
  $("compare-selected").addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");
    if (!button) return;
    if (state.selected.length === 1) { showToast("Keep at least one destination in the comparison."); return; }
    state.selected = state.selected.filter((id) => id !== button.dataset.remove);
    render();
  });
  $("reset-compare").addEventListener("click", () => { state.selected = [...defaults.selected]; render(); showToast("Comparison reset."); });
  $("itinerary-destination").addEventListener("change", (event) => { state.itinerary = event.target.value; render(); });
  $("copy-plan").addEventListener("click", async () => {
    const destination = DESTINATIONS.find((item) => item.id === state.itinerary);
    const cost = estimate(destination);
    const text = `Voyara travel concept · ${destination.name}\nStarting city: ${state.origin}\nTravellers: ${state.adults} adults, ${state.children} children\nLength: ${state.nights} nights\nTravel mode assumption: ${MODE[state.mode].label}\nSample trip total: ${rupees(cost.total)}\nBudget: ${rupees(state.budget)}\n\nIllustrative demo only; confirm real prices and availability before travelling.`;
    try { await navigator.clipboard.writeText(text); showToast("Trip summary copied."); }
    catch { showToast("Copy is unavailable in this browser."); }
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
    }, { threshold: .08 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  } else document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
  render();
}

initialize();
