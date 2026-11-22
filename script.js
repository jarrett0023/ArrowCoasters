const rides = [
  { name: "Corkscrew", park: "Silverwood Theme Park", city: "Athol, Idaho", opened: "1975", model: "Corkscrew", category: "looping", type: "Looping" },
  { name: "Carolina Cyclone", park: "Carowinds", city: "Charlotte, NC", opened: "1980", model: "Custom Looping", category: "looping", type: "Looping" },
  { name: "Georgia Cyclone", park: "Six Flags Over Georgia", city: "Austell, GA", opened: "1990", model: "Corkscrew with Helix", category: "looping", type: "Looping" },
  { name: "Viper", park: "Six Flags Magic Mountain", city: "Valencia, CA", opened: "1990", model: "Custom Looping", category: "looping", type: "Looping" },
  { name: "Iron Dragon", park: "Cedar Point", city: "Sandusky, OH", opened: "1987", model: "Suspended Coaster", category: "suspended", type: "Suspended" },
  { name: "Ninja", park: "Six Flags Magic Mountain", city: "Valencia, CA", opened: "1988", model: "Suspended Coaster", category: "suspended", type: "Suspended" },
  { name: "Vortex", park: "Kings Island", city: "Mason, OH", opened: "1987", model: "Suspended Coaster", category: "suspended", type: "Suspended" },
  { name: "Runaway Mine Train", park: "Six Flags Over Texas", city: "Arlington, TX", opened: "1966", model: "Mine Train", category: "mine", type: "Mine Train" },
  { name: "Runaway Mine Train", park: "Six Flags Great Adventure", city: "Jackson, NJ", opened: "1974", model: "Mine Train", category: "mine", type: "Mine Train" },
  { name: "Gold Rusher", park: "Six Flags Magic Mountain", city: "Valencia, CA", opened: "1971", model: "Mine Train", category: "mine", type: "Mine Train" },
  { name: "Rail Blazer", park: "Great America", city: "Santa Clara, CA", opened: "1976", model: "Mine Train", category: "mine", type: "Mine Train" },
  { name: "The Mindbender", park: "Galaxyland", city: "Edmonton, Alberta", opened: "1985", model: "Custom Looping", category: "looping", type: "Looping" },
  { name: "Cobra", park: "La Ronde", city: "Montreal, Quebec", opened: "1995", model: "Steel Coaster", category: "inverted", type: "Inverted" }
];

const grid = document.querySelector("#ride-grid");
const template = document.querySelector("#ride-template");
let activeFilter = "all";

function render() {
  const query = document.querySelector("#search").value.trim().toLowerCase();
  const filtered = rides.filter((ride) => {
    const matchesFilter = activeFilter === "all" || ride.category === activeFilter;
    const haystack = `${ride.name} ${ride.park} ${ride.city}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  grid.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No rides match this search.";
    grid.append(empty);
    return;
  }

  filtered.forEach((ride) => {
    const card = template.content.cloneNode(true);
    const index = rides.indexOf(ride) + 1;
    card.querySelector(".ride-number").textContent = String(index).padStart(2, "0");
    card.querySelector(".ride-type").textContent = ride.type;
    card.querySelector("h2").textContent = ride.name;
    card.querySelector(".park").textContent = `${ride.park} · ${ride.city}`;
    card.querySelector(".opened").textContent = ride.opened;
    card.querySelector(".model").textContent = ride.model;
    grid.append(card);
  });
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    render();
  });
});

document.querySelector("#search").addEventListener("input", render);
render();
