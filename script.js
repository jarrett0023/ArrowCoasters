const rides = [
  { name: "Adventure Express", park: "Kings Island", city: "Mason, Ohio", opened: "1991", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaaemmc", officialUrl: "https://www.sixflags.com/kingsisland/attractions/adventure-express", category: "mine", type: "Mine Train" },
  { name: "Bat", park: "Kings Island", city: "Mason, Ohio", opened: "1993", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aadecjc", officialUrl: "https://www.sixflags.com/kingsisland/attractions/the-bat", category: "suspended", type: "Suspended Coaster" },
  { name: "Big Bad John", park: "Magic Springs Theme and Water Park", city: "Hot Springs, Arkansas", opened: "2002", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaggqbc", officialUrl: "https://magicsprings.com/rides-thrill/#", category: "mine", type: "Mine Train" },
  { name: "Big One", park: "Pleasure Beach Resort", city: "Blackpool, Lancashire", opened: "1994", model: "Hyper Coaster", status: "Operating", image: "https://rcdb.com/aaanvjc", officialUrl: "https://www.blackpoolpleasurebeach.com/thrill-seekers/",category: "other", type: "Hyper Coaster" },
  { name: "Canyon Blaster", park: "Adventuredome", city: "Las Vegas, Nevada", opened: "1993", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaahtc", officialUrl: "https://www.circuscircus.com/attractions/adventuredome/", category: "looping", type: "Custom Looping Coaster" },
  { name: "Canyon Blaster", park: "Great Escape", city: "Queensbury, New York", opened: "2003", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aahdfoc", category: "mine", type: "Mine Train" },
  { name: "Carolina Cyclone", park: "Carowinds", city: "Charlotte, North Carolina", opened: "1980", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aadpmhc", officialUrl: "https://www.sixflags.com/carowinds/attractions/carolina-cyclone", category: "looping", type: "Custom Looping Coaster" },
  { name: "Carolina Goldrusher", park: "Carowinds", city: "Charlotte, North Carolina", opened: "1973", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aadstic", officialUrl: "https://www.sixflags.com/carowinds/attractions/carolina-goldrusher", category: "mine", type: "Mine Train" },
  { name: "Cedar Creek Mine Ride", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1969", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaivuvc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/cedar-creek-mine-ride", category: "mine", type: "Mine Train" },
  { name: "Corkscrew", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1976", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaaccc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/corkscrew", category: "looping", type: "Custom Looping Coaster" },
  { name: "Corkscrew", park: "Valleyfair", city: "Shakopee, Minnesota", opened: "1980", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aadzlgc", category: "looping", type: "Custom Looping Coaster" },
  { name: "Corkscrew", park: "Silverwood Theme Park", city: "Athol, Idaho", opened: "1990", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaabaec", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew", park: "Michigan's Adventure", city: "Muskegon, Michigan", opened: "1979", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaaqtgc", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew", park: "Rusutsu Resort", city: "Rusutsu, Abuta", opened: "1983", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaavyrc", category: "looping", type: "Corkscrew" },
  { name: "Cork Screw", park: "Benyland", city: "Sendai, Miyagi", opened: "1980", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aahsqwc", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew", park: "Nagashima Spa Land", city: "Kuwana, Mie", opened: "2012", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aafannc", category: "looping", type: "Corkscrew" },
  { name: "Corkscrew Coaster", park: "Rainbow's End", city: "Manukau City, Auckland", opened: "1986", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aagilwc", category: "looping", type: "Loop & Corkscrew" },
  { name: "Dahlonega Mine Train", park: "Six Flags Over Georgia", city: "Austell, Georgia", opened: "1967", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aadwymc", category: "mine", type: "Mine Train" },
  { name: "Demon", park: "Six Flags Great America", city: "Gurnee, Illinois", opened: "1976", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaaalc", officialUrl: "https://www.sixflags.com/greatamerica/attractions/demon", category: "looping", type: "Custom Looping Coaster" },
  { name: "Demon", park: "California's Great America", city: "Santa Clara, California", opened: "1976", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaabydc", officialUrl: "https://www.sixflags.com/cagreatamerica/attractions/demon", category: "looping", type: "Custom Looping Coaster" },
  { name: "Desperado", park: "Buffalo Bill's Resort & Casino", city: "Primm, Nevada", opened: "1994", model: "Hyper Coaster", status: "SBNO", image: "https://rcdb.com/aaaahcc", category: "other", type: "Hyper Coaster" },
  { name: "Diablo - Tren de la Mina", park: "PortAventura Park", city: "Salou, Tarragona", opened: "1995", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaactgc", category: "mine", type: "Mine Train" },
  { name: "Diamondback", park: "Frontier City", city: "Oklahoma City, Oklahoma", opened: "1994", model: "Launched Loop", status: "Operating", image: "https://rcdb.com/aagqvac", category: "looping", type: "Launched Loop" },
  { name: "Dragon Fyre", park: "Canada's Wonderland", city: "Vaughan, Ontario", opened: "1981", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aadeivc", officialUrl: "https://www.sixflags.com/canadaswonderland/attractions/dragon-fyre", category: "looping", type: "Custom Looping Coaster" },
  { name: "Dragon Mountain", park: "Marineland Theme Park", city: "Niagara Falls, Ontario", opened: "1983", model: "Custom Looping Coaster", status: "SBNO", image: "https://rcdb.com/aadefrc", category: "suspended", type: "Custom Looping Coaster" },
  { name: "Excalibur", park: "Valleyfair", city: "Shakopee, Minnesota", opened: "1989", model: "Special Coaster Systems", status: "Operating", image: "https://rcdb.com/aaaaijc", category: "suspended", type: "Special Coaster Systems" },
  { name: "Fantasia Special", park: "Tongdo Fantasia", city: "Yangsan, Gyeongsangbuk-do", opened: "1993", model: "Custom Looping Coaster", status: "SBNO", image: "https://rcdb.com/aaegzac", category: "looping", type: "Custom Looping Coaster" },
  { name: "Gemini", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1978", model: "Special Coaster Systems", status: "Operating", image: "https://rcdb.com/aaaacdc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/gemini", category: "other", type: "Special Coaster Systems" },
  { name: "Gold Coaster", park: "Dreamworld", city: "Coomera, Queensland", opened: "2001", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aahshkc", category: "looping", type: "Custom Looping Coaster" },
  { name: "Gold Rusher", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "1971", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aahqsbc", category: "mine", type: "Mine Train" },
  { name: "Halilintar", park: "Dunia Fantasi", city: "North Jakarta, Jakarta", opened: "1987", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aagerxc", category: "looping", type: "Loop & Corkscrew" },
  { name: "Iron Dragon", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1987", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aabhnpc", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/iron-dragon", category: "suspended", type: "Suspended Coaster" },
  { name: "Loch Ness Monster", park: "Busch Gardens Williamsburg", city: "Williamsburg, Virginia", opened: "1978", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaifbwc", category: "looping", type: "Custom Looping Coaster" },
  { name: "Mad Mouse", park: "Michigan's Adventure", city: "Muskegon, Michigan", opened: "1999", model: "Mad Mouse", status: "Operating", image: "https://rcdb.com/aaadftc", category: "other", type: "Mad Mouse" },
  { name: "Mad Mouse", park: "Valleyfair", city: "Shakopee, Minnesota", opened: "1999", model: "Mad Mouse", status: "Operating", image: "https://rcdb.com/aaaasjc", category: "other", type: "Mad Mouse" },
  { name: "Magnum XL-200", park: "Cedar Point", city: "Sandusky, Ohio", opened: "1989", model: "Hyper Coaster", status: "Operating", image: "https://rcdb.com/aaivwic", officialUrl: "https://www.sixflags.com/cedarpoint/attractions/magnum-xl-200", category: "other", type: "Hyper Coaster" },
  { name: "Magnus", park: "Salitre Magico", city: "Bogotá, Cundinamarca", opened: "2000", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aahsjlc", category: "looping", type: "Corkscrew" },
  { name: "Marche du Mille-pattes", park: "La Ronde", city: "Montréal, Québec", opened: "1967", model: "Mini Mine Train", status: "Operating", image: "https://rcdb.com/aaafgmc", category: "mine", type: "Mini Mine Train" },
  { name: "Matterhorn Bobsleds", park: "Disneyland", city: "Anaheim, California", opened: "1959", model: "Special Coaster Systems", status: "Operating", image: "https://rcdb.com/aaapoyc", officialUrl: "https://disneyland.disney.go.com/attractions/disneyland/matterhorn-bobsleds/", category: "other", type: "Special Coaster Systems" },
  { name: "Mini Mine Train", park: "Six Flags Over Texas", city: "Arlington, Texas", opened: "1969", model: "Mini Mine Train", status: "Operating", image: "https://rcdb.com/aaaagyc", category: "mine", type: "Mini Mine Train" },
  { name: "Ninja", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "1988", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aaaajbc", officialUrl: "https://www.sixflags.com/magicmountain/attractions/ninja", category: "suspended", type: "Suspended Coaster" },
  { name: "Phantom's Revenge", park: "Kennywood", city: "West Mifflin, Pennsylvania", opened: "1991", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaaiwc", category: "looping", type: "Custom Looping Coaster" },
  { name: "Psycho Mouse", park: "California's Great America", city: "Santa Clara, California", opened: "2001", model: "Mad Mouse", status: "Operating", image: "https://rcdb.com/aaacblc", category: "other", type: "Mad Mouse" },
  { name: "Revolution", park: "Pleasure Beach Resort", city: "Blackpool, Lancashire", opened: "1979", model: "Launched Loop", status: "Operating", image: "https://rcdb.com/aafaszc", category: "looping", type: "Launched Loop" },
  { name: "River King Mine Train", park: "Mid America Adventure", city: "Eureka, Missouri", opened: "1971", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaabbic", category: "mine", type: "Mine Train" },
  { name: "Road Runner Express", park: "Six Flags Fiesta Texas", city: "San Antonio, Texas", opened: "1997", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaewtjc", officialUrl: "https://www.sixflags.com/fiestatexas/attractions/road-runner-express", category: "mine", type: "Mine Train" },
  { name: "Roller Coaster", park: "MGM Dizzee World", city: "Muttukadu, Tamil Nadu", opened: "1996", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aabcvjc", category: "looping", type: "Corkscrew" },
  { name: "Rolling X-Train", park: "Everland", city: "Yongin-si, Gyeonggi-do", opened: "1988", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aafowsc", category: "looping", type: "Custom Looping Coaster" },
  { name: "Runaway Mine Train", park: "Six Flags Over Texas", city: "Arlington, Texas", opened: "1966", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aagjpkc", officialUrl: "https://www.sixflags.com/overtexas/attractions/runaway-mine-train", category: "mine", type: "Mine Train" },
  { name: "Runaway Mine Train", park: "Six Flags Great Adventure", city: "Jackson, New Jersey", opened: "1974", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaftyhc", category: "mine", type: "Mine Train" },
  { name: "Sidewinder", park: "Elitch Gardens", city: "Denver, Colorado", opened: "1995", model: "Launched Loop", status: "Operating", image: "https://rcdb.com/aaabmxc", category: "looping", type: "Launched Loop" },
  { name: "Steamin' Demon", park: "Great Escape", city: "Queensbury, New York", opened: "1984", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aahrmhc", category: "looping", type: "Loop & Corkscrew" },
  { name: "Steeplechase", park: "Pleasure Beach Resort", city: "Blackpool, Lancashire", opened: "1977", model: "Steeplechase", status: "Operating", image: "https://rcdb.com/aaeftcc", category: "other", type: "Steeplechase" },
  { name: "Tennessee Tornado", park: "Dollywood", city: "Pigeon Forge, Tennessee", opened: "1999", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaenyc", officialUrl: "https://www.dollywood.com/themepark/rides/tennessee-tornado", category: "looping", type: "Custom Looping Coaster" },
  { name: "The Dragon", park: "Ocean Park", city: "Hong Kong Island, Hong Kong", opened: "1984", model: "Custom Looping Coaster", status: "SBNO", image: "https://rcdb.com/aahzjec", category: "looping", type: "Custom Looping Coaster" },
  { name: "Thunderation", park: "Silver Dollar City", city: "Branson, Missouri", opened: "1993", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aacjpoc", category: "mine", type: "Mine Train" },
  { name: "Trailblazer", park: "Hersheypark", city: "Hershey, Pennsylvania", opened: "1974", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaabjtc", officialUrl: "https://www.hersheypark.com/things-to-do/rides-and-attractions/trailblazer", category: "mine", type: "Mine Train" },
  { name: "Vampire", park: "Chessington World of Adventures", city: "Chessington, Greater London", opened: "1990", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aaafakc", category: "suspended", type: "Suspended Coaster" },
  { name: "Viper", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "1990", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aaaacvc", officialUrl: "https://www.sixflags.com/magicmountain/attractions/viper", category: "looping", type: "Custom Looping Coaster" },
  { name: "Viper", park: "Six Flags Darien Lake", city: "Darien Center, New York", opened: "1982", model: "Custom Looping Coaster", status: "Operating", image: "https://rcdb.com/aahfydc", category: "looping", type: "Custom Looping Coaster" },
  { name: "Vortex", park: "Canada's Wonderland", city: "Vaughan, Ontario", opened: "1991", model: "Suspended Coaster", status: "Operating", image: "https://rcdb.com/aadeloc", officialUrl: "https://www.sixflags.com/canadaswonderland/attractions/vortex", category: "suspended", type: "Suspended Coaster" },
  { name: "Vortex", park: "Calaway Park", city: "Calgary, Alberta", opened: "1982", model: "Corkscrew", status: "Operating", image: "https://rcdb.com/aaamxjc", category: "looping", type: "Corkscrew" },
  { name: "X2", park: "Six Flags Magic Mountain", city: "Valencia, California", opened: "2002", model: "4th Dimension", status: "SBNO", image: "https://rcdb.com/aagjllc", category: "looping", type: "4th Dimension" },
  { name: "Yagiyama Cyclone", park: "Benyland", city: "Sendai, Miyagi", opened: "1988", model: "Mine Train", status: "Operating", image: "https://rcdb.com/aaaqerc", category: "mine", type: "Mine Train" },
  { name: "Zimerman", park: "Glorious Fantasyland", city: "Dapitan City, Zamboanga del Norte", opened: "2014", model: "Loop & Corkscrew", status: "Operating", image: "https://rcdb.com/aadzuuc", category: "looping", type: "Loop & Corkscrew" },
];

const grid = document.querySelector("#ride-grid");
const template = document.querySelector("#ride-template");
let activeFilter = "all";
let activeStatus = "all";

const operatingCount = rides.filter((ride) => ride.status === "Operating").length;
const sbnoCount = rides.filter((ride) => ride.status === "SBNO").length;
document.querySelector("#operating-count").textContent = operatingCount;
document.querySelector("#sbno-count").textContent = sbnoCount;

function render() {
  const query = document.querySelector("#search").value.trim().toLowerCase();
  const filtered = rides.filter((ride) => {
    const matchesFilter = activeFilter === "all" || ride.category === activeFilter;
    const matchesStatus = activeStatus === "all" || ride.status === activeStatus;
    const haystack = `${ride.name} ${ride.park} ${ride.city}`.toLowerCase();
    return matchesFilter && matchesStatus && haystack.includes(query);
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
    const photo = card.querySelector(".ride-photo");
    const image = photo.querySelector("img");
    const nameLink = card.querySelector(".ride-name");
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
    card.querySelector(".opened").textContent = ride.opened;
    card.querySelector(".model").textContent = ride.model;
    card.querySelector(".status").textContent = ride.status;
    photo.href = ride.image;
    image.src = ride.image;
    image.alt = `${ride.name} at ${ride.park}`;
    image.addEventListener("error", () => {
      photo.hidden = true;
      photo.parentElement.querySelector(".ride-art").hidden = false;
    }, { once: true });
    grid.append(card);
  });
}

document.querySelectorAll(".type-filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".type-filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    render();
  });
});

document.querySelectorAll(".status-filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".status-filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeStatus = button.dataset.status;
    render();
  });
});

document.querySelector("#search").addEventListener("input", render);
render();
