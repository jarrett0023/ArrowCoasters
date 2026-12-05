// Store the ride records used to populate the archive and calculate its counts.
const rides = [
  { name: "Adventure Express", park: "Kings Island", city: "Mason, Ohio", opened: "1991", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaaemmc", officialUrl: "https://www.sixflags.com/kingsisland/attractions/adventure-express", note: "", category: "mine", type: "Mine Train" },
  { name: "Bat", park: "Kings Island", city: "Mason, Ohio", opened: "1993", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aadecjc", officialUrl: "https://www.sixflags.com/kingsisland/attractions/the-bat", note: "", category: "suspended", type: "Suspended Coaster" },
  { name: "Big Bad John", park: "Magic Springs Theme and Water Park", city: "Hot Springs, Arkansas", opened: "2002", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaggqbc", officialUrl: "https://magicsprings.com/rides-thrill/#", note: "", category: "mine", type: "Mine Train" },
  { name: "Big One", park: "Pleasure Beach Resort", city: "Blackpool, Lancashire", opened: "1994", model: "Hyper Coaster", status: "Operating", image: "https://rcdb.com/aaanvjc", officialUrl: "https://www.blackpoolpleasurebeach.com/thrill-seekers/", note: "", category: "other", type: "Hyper Coaster" },
  { name: "Canyon Blaster", park: "Adventuredome", city: "Las Vegas, Nevada", opened: "1993", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaahtc", officialUrl: "https://www.circuscircus.com/attractions/adventuredome/", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Canyon Blaster", park: "Great Escape", city: "Queensbury, New York", opened: "2003", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aahdfoc", officialUrl: "https://greatescapeparks.enchantedparks.com/rides-and-experiences/attractions/canyon-blaster/", note: "", category: "mine", type: "Mine Train" },
  { name: "Carolina Cyclone", park: "Carowinds", city: "Charlotte, North Carolina", opened: "1980", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aadpmhc", officialUrl: "https://www.sixflags.com/carowinds/attractions/carolina-cyclone", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Carolina Goldrusher", park: "Carowinds", city: "Charlotte, North Carolina", opened: "1973", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aadstic", officialUrl: "https://www.sixflags.com/carowinds/attractions/carolina-goldrusher", note: "", category: "mine", type: "Mine Train" },
  { name: "Cedar Creek Mine Ride", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1969", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaivuvc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/cedar-creek-mine-ride", note: "", category: "mine", type: "Mine Train" },
  { name: "Corkscrew", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1976", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaaccc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/corkscrew", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Corkscrew", park: "Valleyfair", city: "Shakopee, Minnesota", opened: "1980", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aadzlgc", officialUrl: "https://valleyfair.enchantedparks.com/rides-and-experiences/attractions/corkscrew/", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Corkscrew", park: "Silverwood Theme Park", city: "Athol, Idaho", opened: "1990", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaabaec", officialUrl: "https://www.silverwoodthemepark.com/rides/corkscrew.php", note: "", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew", park: "Michigan's Adventure", city: "Muskegon, Michigan", opened: "1979", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaaqtgc", officialUrl: "https://miadventure.enchantedparks.com/rides-and-experiences/attractions/corkscrew/", note: "", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew", park: "Rusutsu Resort", city: "Rusutsu, Abuta", opened: "1983", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaavyrc", officialUrl: "https://rusutsu.com/en/amusement-park/attractions/", note: "", category: "looping", type: "Corkscrew" },
  { name: "Cork Screw", park: "Benyland", city: "Sendai, Miyagi", opened: "1980", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aahsqwc", officialUrl: "https://www.benyland.com/attraction/", note: "", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew", park: "Nagashima Spa Land", city: "Kuwana, Mie", opened: "2012", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aafannc", officialUrl: "https://www.nagashima-onsen.co.jp/spaland/attraction/thrill/thrill03.html#corkscrew", note: "", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew Coaster", park: "Rainbow's End", city: "Manukau City, Auckland", opened: "1986", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aagilwc", officialUrl: "https://rainbowsend.co.nz/rides/categories/thrill-rides/corkscrew-roller-coaster", note: "", category: "looping", type: "Loop & Corkscrew" },
  { name: "Dahlonega Mine Train", park: "Six Flags Over Georgia", city: "Austell, Georgia", opened: "1967", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aadwymc", officialUrl: "https://www.sixflags.com/overgeorgia/attractions/dahlonega-mine-train", note: "", category: "mine", type: "Mine Train" },
  { name: "Demon", park: "Six Flags Great America", city: "Gurnee, Illinois", opened: "1976", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaaalc", officialUrl: "https://www.sixflags.com/greatamerica/attractions/demon", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Demon", park: "California's Great America", city: "Santa Clara, California", opened: "1976", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaabydc", officialUrl: "https://www.sixflags.com/cagreatamerica/attractions/demon", note: "California's Great America is closing at the end of 2027.", category: "looping", type: "Custom Looping Coaster" },
  { name: "Desperado", park: "Buffalo Bill's Resort & Casino", city: "Primm, Nevada", opened: "1994", model: "Hyper Coaster", status: "SBNO", image: "https://rcdb.com/aaaahcc", note: "", category: "other", type: "Hyper Coaster" },
  { name: "Diablo - Tren de la Mina", park: "PortAventura Park", city: "Salou, Tarragona", opened: "1995", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaactgc", officialUrl: "https://www.portaventuraworld.com/en/rides/el-diablo-tren-de-la-mina", note: "", category: "mine", type: "Mine Train" },
  { name: "Diamondback", park: "Frontier City", city: "Oklahoma City, Oklahoma", opened: "1994", model: "Launched Loop", status: "Operating", image: "https://rcdb.com/aagqvac", officialUrl: "https://www.sixflags.com/frontiercity/attractions/diamondback", note: "", category: "looping", type: "Launched Loop" },
  { name: "Dragon Fyre", park: "Canada's Wonderland", city: "Vaughan, Ontario", opened: "1981", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aadeivc", officialUrl: "https://www.sixflags.com/canadaswonderland/attractions/dragon-fyre", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Dragon Mountain", park: "Marineland Theme Park", city: "Niagara Falls, Ontario", opened: "1983", model: "Custom Looping Coaster", status: "SBNO", image: "https://rcdb.com/aadefrc", note: "", category: "suspended", type: "Custom Looping Coaster" },
  { name: "Excalibur", park: "Valleyfair", city: "Shakopee, Minnesota", opened: "1989", model: "Special Coaster Systems", status: "Operating", image: "https://rcdb.com/aaaaijc", officialUrl: "https://valleyfair.enchantedparks.com/rides-and-experiences/attractions/excalibur/", note: "", category: "suspended", type: "Special Coaster Systems" },
  { name: "Fantasia Special", park: "Tongdo Fantasia", city: "Yangsan, Gyeongsangbuk-do", opened: "1993", model: "Custom Looping Coaster", status: "SBNO", image: "https://rcdb.com/aaegzac", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Gemini", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1978", model: "Special Coaster Systems", status: "Operating", image: "https://rcdb.com/aaaacdc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/gemini", note: "", category: "other", type: "Special Coaster Systems" },
  { name: "Gold Coaster", park: "Dreamworld", city: "Coomera, Queensland", opened: "2001", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aahshkc", officialUrl: "https://www.dreamworld.com.au/rides-and-attractions/the-gold-coaster/", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Gold Rusher", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "1971", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aahqsbc", officialUrl: "https://www.sixflags.com/magicmountain/attractions/gold-rusher", note: "", category: "mine", type: "Mine Train" },
  { name: "Halilintar", park: "Dunia Fantasi", city: "North Jakarta, Jakarta", opened: "1987", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aagerxc", note: "", category: "looping", type: "Loop & Corkscrew" },
  { name: "Iron Dragon", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1987", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aabhnpc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/iron-dragon", note: "", category: "suspended", type: "Suspended Coaster" },
  { name: "Loch Ness Monster", park: "Busch Gardens Williamsburg", city: "Williamsburg, Virginia", opened: "1978", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaifbwc", officialUrl: "https://buschgardens.com/williamsburg/roller-coasters/loch-ness-monster/", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Mad Mouse", park: "Michigan's Adventure", city: "Muskegon, Michigan", opened: "1999", model: "Mad Mouse", status: "Operating", image: "https://rcdb.com/aaadftc", officialUrl: "https://miadventure.enchantedparks.com/rides-and-experiences/attractions/mad-mouse/", note: "", category: "other", type: "Mad Mouse" },
  { name: "Mad Mouse", park: "Valleyfair", city: "Shakopee, Minnesota", opened: "1999", model: "Mad Mouse", status: "Operating", image: "https://rcdb.com/aaaasjc", officialUrl: "https://valleyfair.enchantedparks.com/rides-and-experiences/attractions/mad-mouse/", note: "", category: "other", type: "Mad Mouse" },
  { name: "Magnum XL-200", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1989", model: "Hyper Coaster", status: "Operating", image: "https://rcdb.com/aaivwic", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/magnum-xl-200", note: "", category: "other", type: "Hyper Coaster" },
  { name: "Magnus", park: "Salitre Magico", city: "Bogotá, Cundinamarca", opened: "2000", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aahsjlc", officialUrl: "https://salitremagico.com.co/atraccion/magnus/", note: "", category: "looping", type: "Corkscrew" },
  { name: "Marche du Mille-pattes", park: "La Ronde", city: "Montréal, Québec", opened: "1967", model: "Mini Mine Train", status: "Operating", image: "https://rcdb.com/aaafgmc", officialUrl: "https://laronde.com/attraction/la-marche-du-mille-pattes/", note: "", category: "mine", type: "Mini Mine Train" },
  { name: "Matterhorn Bobsleds", park: "Disneyland", city: "Anaheim, California", opened: "1959", model: "Special Coaster Systems", status: "Operating", image: "https://rcdb.com/aaapoyc", officialUrl: "https://disneyland.disney.go.com/attractions/disneyland/matterhorn-bobsleds/", note: "", category: "other", type: "Special Coaster Systems" },
  { name: "Mini Mine Train", park: "Six Flags Over Texas", city: "Arlington, Texas", opened: "1969", model: "Mini Mine Train", status: "Operating", image: "https://rcdb.com/aaaagyc", officialUrl: "https://www.sixflags.com/overtexas/attractions/mini-mine-train", note: "", category: "mine", type: "Mini Mine Train" },
  { name: "Ninja", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "1988", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aaaajbc", officialUrl: "https://www.sixflags.com/magicmountain/attractions/ninja", note: "", category: "suspended", type: "Suspended Coaster" },
  { name: "Phantom's Revenge", park: "Kennywood", city: "West Mifflin, Pennsylvania", opened: "1991", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaaiwc", officialUrl: "https://www.kennywood.com/discover-the-park/attractions/phantoms-revenge/", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Psycho Mouse", park: "California's Great America", city: "Santa Clara, California", opened: "2001", model: "Mad Mouse", status: "Operating", image: "https://rcdb.com/aaacblc", officialUrl: "https://www.sixflags.com/cagreatamerica/attractions/psycho-mouse", note: "California's Great America is closing at the end of 2027.", category: "other", type: "Mad Mouse" },
  { name: "Revolution", park: "Pleasure Beach Resort", city: "Blackpool, Lancashire", opened: "1979", model: "Launched Loop", status: "Operating", image: "https://rcdb.com/aafaszc", officialUrl: "https://www.blackpoolpleasurebeach.com/revolution/", note: "", category: "looping", type: "Launched Loop" },
  { name: "River King Mine Train", park: "Mid America Adventure", city: "Eureka, Missouri", opened: "1971", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaabbic", officialUrl: "https://midamericaadventure.enchantedparks.com/rides-and-experiences/attractions/river-king-mine-train/", note: "", category: "mine", type: "Mine Train" },
  { name: "Road Runner Express", park: "Six Flags Fiesta Texas", city: "San Antonio, Texas", opened: "1997", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaewtjc", officialUrl: "https://www.sixflags.com/fiestatexas/attractions/road-runner-express", note: "", category: "mine", type: "Mine Train" },
  { name: "Roller Coaster", park: "MGM Dizzee World", city: "Muttukadu, Tamil Nadu", opened: "1996", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aabcvjc", officialUrl: "https://www.mgmdizzeeworld.com/rides-attractions.html", note: "", category: "looping", type: "Corkscrew" },
  { name: "Rolling X-Train", park: "Everland", city: "Yongin-si, Gyeonggi-do", opened: "1988", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aafowsc", officialUrl: "https://www.everland.com/everland/information/dailypark", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Runaway Mine Train", park: "Six Flags Over Texas", city: "Arlington, Texas", opened: "1966", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aagjpkc", officialUrl: "https://www.sixflags.com/overtexas/attractions/runaway-mine-train", note: "", category: "mine", type: "Mine Train" },
  { name: "Runaway Mine Train", park: "Six Flags Great Adventure", city: "Jackson, New Jersey", opened: "1974", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaftyhc", officialUrl: "https://www.sixflags.com/greatadventure/attractions/runaway-train", note: "", category: "mine", type: "Mine Train" },
  { name: "Sidewinder", park: "Elitch Gardens", city: "Denver, Colorado", opened: "1995", model: "Launched Loop", status: "Operating", image: "https://rcdb.com/aaabmxc", officialUrl: "https://elitchgardens.com/attractions/sidewinder/", note: "", category: "looping", type: "Launched Loop" },
  { name: "Steamin' Demon", park: "Great Escape", city: "Queensbury, New York", opened: "1984", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aahrmhc", officialUrl: "https://greatescapeparks.enchantedparks.com/rides-and-experiences/attractions/steamin-demon/", note: "", category: "looping", type: "Loop & Corkscrew" },
  { name: "Steeplechase", park: "Pleasure Beach Resort", city: "Blackpool, Lancashire", opened: "1977", model: "Steeplechase", status: "Operating", image: "https://rcdb.com/aaeftcc", officialUrl: "https://blackpool.com/pleasure-beach-steeplechase/", note: "", category: "other", type: "Steeplechase" },
  { name: "Tennessee Tornado", park: "Dollywood", city: "Pigeon Forge, Tennessee", opened: "1999", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaenyc", officialUrl: "https://www.dollywood.com/themepark/rides/tennessee-tornado", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "The Dragon", park: "Ocean Park", city: "Hong Kong Island, Hong Kong", opened: "1984", model: "Custom Looping Coaster", status: "SBNO", image: "https://rcdb.com/aahzjec", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Thunderation", park: "Silver Dollar City", city: "Branson, Missouri", opened: "1993", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aacjpoc", officialUrl: "https://www.silverdollarcity.com/theme-park/attractions/rides/thunderation/", note: "", category: "mine", type: "Mine Train" },
  { name: "Trailblazer", park: "Hersheypark", city: "Hershey, Pennsylvania", opened: "1974", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaabjtc", officialUrl: "https://www.hersheypark.com/things-to-do/rides-and-attractions/trailblazer", note: "", category: "mine", type: "Mine Train" },
  { name: "Vampire", park: "Chessington World of Adventures", city: "Chessington, Greater London", opened: "1990", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aaafakc", officialUrl: "https://www.chessington.com/explore/theme-park-zoo/rides-attractions/vampire/", note: "", category: "suspended", type: "Suspended Coaster" },
  { name: "Viper", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "1990", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaacvc", officialUrl: "https://www.sixflags.com/magicmountain/attractions/viper", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Viper", park: "Six Flags Darien Lake", city: "Darien Center, New York", opened: "1982", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aahfydc", officialUrl: "https://www.sixflags.com/darienlake/attractions/viper", note: "", category: "looping", type: "Custom Looping Coaster" },
  { name: "Vortex", park: "Canada's Wonderland", city: "Vaughan, Ontario", opened: "1991", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aadeloc", officialUrl: "https://www.sixflags.com/canadaswonderland/attractions/vortex", note: "", category: "suspended", type: "Suspended Coaster" },
  { name: "Vortex", park: "Calaway Park", city: "Calgary, Alberta", opened: "1982", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaamxjc", officialUrl: "https://www.calawaypark.com/in-the-park/rides/", note: "", category: "looping", type: "Corkscrew" },
  { name: "X2", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "2002", model: "4th Dimension", status: "SBNO", image: "https://rcdb.com/aagjllc", note: "", category: "looping", type: "4th Dimension" },
  { name: "Yagiyama Cyclone", park: "Benyland", city: "Sendai, Miyagi", opened: "1988", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaaqerc", officialUrl: "https://www.benyland.com/attraction/", note: "", category: "mine", type: "Mine Train" },
  { name: "Zimerman", park: "Glorious Fantasyland", city: "Dapitan City, Zamboanga del Norte", opened: "2014", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aadzuuc", note: "", category: "looping", type: "Loop & Corkscrew" },
];

// Cache references to the main grid and card template.
const grid = document.querySelector("#ride-grid");
const template = document.querySelector("#ride-template");

// Track the currently selected ride-type and operating-status filters.
let activeFilter = "all";
let activeStatus = "all";

// Count rides by status and display the totals in the page header.
const operatingCount = rides.filter((ride) => ride.status === "Operating").length;
const sbnoCount = rides.filter((ride) => ride.status === "SBNO").length;
document.querySelector("#operating-count").textContent = operatingCount;
document.querySelector("#sbno-count").textContent = sbnoCount;

// Render the archive cards that match the active filters and search text.
function render() {
  // Read and normalize the search value for a case-insensitive name/park/city search.
  const query = document.querySelector("#search").value.trim().toLowerCase();
  const filtered = rides.filter((ride) => {
    // Include a ride only when it matches both filter selections and the search query.
    const matchesFilter = activeFilter === "all" || ride.category === activeFilter;
    const matchesStatus = activeStatus === "all" || ride.status === activeStatus;
    const haystack = `${ride.name} ${ride.park} ${ride.city}`.toLowerCase();
    return matchesFilter && matchesStatus && haystack.includes(query);
  });

  // Clear the previous cards and show an empty-state message when no rides match.
  grid.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No rides match this search.";
    grid.append(empty);
    return;
  }

  // Clone a card for each matching ride and fill it with ride details.
  filtered.forEach((ride) => {
    const card = template.content.cloneNode(true);
    const index = rides.indexOf(ride) + 1;
    const photo = card.querySelector(".ride-photo");
    const image = photo.querySelector("img");
    const nameLink = card.querySelector(".ride-name");

    // Populate the number, type, name, location, opening year, model, and status.
    card.querySelector(".ride-number").textContent = String(index).padStart(2, "0");
    card.querySelector(".ride-type").textContent = ride.type;
    nameLink.textContent = ride.name;
    if (ride.officialUrl) {
      nameLink.href = ride.officialUrl;
    } else {
      nameLink.removeAttribute("href");
      nameLink.removeAttribute("target");
      nameLink.removeAttribute("rel");
    }
    card.querySelector(".park").textContent = `${ride.park} \u00b7 ${ride.city}`;
    const note = card.querySelector(".ride-note");
    note.textContent = ride.note;
    note.hidden = !ride.note;
    card.querySelector(".opened").textContent = ride.opened;
    card.querySelector(".model").textContent = ride.model;
    card.querySelector(".status").textContent = ride.status;

    // Link the photo to RCDB and provide descriptive alternative text.
    photo.href = ride.image;
    image.src = ride.image;
    image.alt = `${ride.name} at ${ride.park}`;

    // Replace a missing photo with a CSS ride illustration.
    image.addEventListener("error", () => {
      photo.hidden = true;
      photo.parentElement.querySelector(".ride-art").hidden = false;
    }, { once: true });
    grid.append(card);
  });
}

// Handle ride-type filter button clicks and rerender the matching cards.
document.querySelectorAll(".type-filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".type-filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    render();
  });
});

// Handle operating-status filter button clicks and rerender the matching cards.
document.querySelectorAll(".status-filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".status-filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeStatus = button.dataset.status;
    render();
  });
});

// Rerender as the visitor types in the search field.
document.querySelector("#search").addEventListener("input", render);

// Perform the initial archive render when the page loads.
render();
