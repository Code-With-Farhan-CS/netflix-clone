const IMG = "https://image.tmdb.org/t/p/";
const poster = (path) => `${IMG}w500${path}`;
const backdrop = (path) => `${IMG}original${path}`;

const titles = [
  {
    id: 1,
    title: "Stranger Things",
    type: "TV Series",
    year: "2016",
    rating: "97% Match",
    maturity: "TV-14",
    seasons: "4 Seasons",
    genre: "Sci-Fi Horror",
    poster: poster("/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"),
    backdrop: backdrop("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"),
    trailer: "b9EkMc79ZSU",
    cast: "Millie Bobby Brown, Finn Wolfhard, David Harbour",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, supernatural forces, and one strange little girl."
  },
  {
    id: 2,
    title: "Wednesday",
    type: "TV Series",
    year: "2022",
    rating: "96% Match",
    maturity: "TV-14",
    seasons: "1 Season",
    genre: "Mystery",
    poster: poster("/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"),
    backdrop: backdrop("/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg"),
    trailer: "Di310WS8zLk",
    cast: "Jenna Ortega, Gwendoline Christie, Catherine Zeta-Jones",
    description: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends and foes at Nevermore Academy."
  },
  {
    id: 3,
    title: "The Witcher",
    type: "TV Series",
    year: "2019",
    rating: "94% Match",
    maturity: "TV-MA",
    seasons: "3 Seasons",
    genre: "Fantasy",
    poster: poster("/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg"),
    backdrop: backdrop("/foGkPxpw9h8zln81j63mix5B7m8.jpg"),
    trailer: "ndl1W4ltcmg",
    cast: "Henry Cavill, Anya Chalotra, Freya Allan",
    description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts."
  },
  {
    id: 4,
    title: "Squid Game",
    type: "TV Series",
    year: "2021",
    rating: "98% Match",
    maturity: "TV-MA",
    seasons: "1 Season",
    genre: "Thriller",
    poster: poster("/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg"),
    backdrop: backdrop("/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg"),
    trailer: "oqxAJKy0ii4",
    cast: "Lee Jung-jae, Park Hae-soo, Jung Ho-yeon",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize, but the stakes are deadly."
  },
  {
    id: 5,
    title: "Money Heist",
    type: "TV Series",
    year: "2017",
    rating: "95% Match",
    maturity: "TV-MA",
    seasons: "5 Parts",
    genre: "Crime Drama",
    poster: poster("/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"),
    backdrop: backdrop("/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg"),
    trailer: "_InqQJRqGW4",
    cast: "Ursula Corbero, Alvaro Morte, Itziar Ituno",
    description: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan."
  },
  {
    id: 6,
    title: "The Queen's Gambit",
    type: "Limited Series",
    year: "2020",
    rating: "97% Match",
    maturity: "TV-MA",
    seasons: "1 Season",
    genre: "Drama",
    poster: poster("/zU0htwkhNvBQdVSIKB9s6hgVeFK.jpg"),
    backdrop: backdrop("/34OGjFEbHj0E3lE2w0iTUVq0CBz.jpg"),
    trailer: "CDrieqwSdgI",
    cast: "Anya Taylor-Joy, Bill Camp, Marielle Heller",
    description: "In a 1950s orphanage, a young girl reveals an astonishing talent for chess while struggling with addiction on her way to stardom."
  },
  {
    id: 7,
    title: "The Dark Knight",
    type: "Movie",
    year: "2008",
    rating: "99% Match",
    maturity: "PG-13",
    seasons: "2h 32m",
    genre: "Action",
    poster: poster("/qJ2tW6WMUDux911r6m7haRef0WH.jpg"),
    backdrop: backdrop("/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg"),
    trailer: "EXeTwQWrcwY",
    cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
    description: "Batman faces his greatest psychological and physical test when the Joker plunges Gotham City into chaos."
  },
  {
    id: 8,
    title: "Inception",
    type: "Movie",
    year: "2010",
    rating: "98% Match",
    maturity: "PG-13",
    seasons: "2h 28m",
    genre: "Sci-Fi Action",
    poster: poster("/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"),
    backdrop: backdrop("/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"),
    trailer: "YoHD9XEInc0",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    description: "A thief who steals corporate secrets through dream-sharing technology gets a chance to erase his criminal history with one impossible job."
  },
  {
    id: 9,
    title: "Interstellar",
    type: "Movie",
    year: "2014",
    rating: "97% Match",
    maturity: "PG-13",
    seasons: "2h 49m",
    genre: "Sci-Fi Drama",
    poster: poster("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"),
    backdrop: backdrop("/pbrkL804c8yAv3zBZR4QPEafpAR.jpg"),
    trailer: "zSWdZVtXT7E",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    description: "With Earth becoming uninhabitable, a pilot and a team of explorers travel through a wormhole in search of a new home for humanity."
  },
  {
    id: 10,
    title: "Dune",
    type: "Movie",
    year: "2021",
    rating: "95% Match",
    maturity: "PG-13",
    seasons: "2h 35m",
    genre: "Sci-Fi Adventure",
    poster: poster("/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"),
    backdrop: backdrop("/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg"),
    trailer: "n9xhJrPXop4",
    cast: "Timothee Chalamet, Rebecca Ferguson, Zendaya",
    description: "A gifted young man travels to the most dangerous planet in the universe to protect the future of his family and his people."
  },
  {
    id: 11,
    title: "Avatar",
    type: "Movie",
    year: "2009",
    rating: "94% Match",
    maturity: "PG-13",
    seasons: "2h 42m",
    genre: "Adventure",
    poster: poster("/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"),
    backdrop: backdrop("/vL5LR6WdxWPjLPFRLe133jXWsh5.jpg"),
    trailer: "5PSNL1qE6VY",
    cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
    description: "On the lush alien world of Pandora, a former Marine finds himself torn between following orders and protecting a place he learns to call home."
  },
  {
    id: 12,
    title: "The Matrix",
    type: "Movie",
    year: "1999",
    rating: "97% Match",
    maturity: "R",
    seasons: "2h 16m",
    genre: "Action Sci-Fi",
    poster: poster("/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"),
    backdrop: backdrop("/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg"),
    trailer: "vKQi3bBA1y8",
    cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
    description: "A hacker discovers that reality is a simulation and joins a rebellion against the machines controlling humanity."
  },
  {
    id: 13,
    title: "Mad Max: Fury Road",
    type: "Movie",
    year: "2015",
    rating: "96% Match",
    maturity: "R",
    seasons: "2h",
    genre: "Action",
    poster: poster("/hA2ple9q4qnwxp3hKVNhroipsir.jpg"),
    backdrop: backdrop("/phszHPFVhPHhMZgo0fWTKBDQsJA.jpg"),
    trailer: "hEJnMQG9ev8",
    cast: "Tom Hardy, Charlize Theron, Nicholas Hoult",
    description: "In a post-apocalyptic wasteland, Max joins Furiosa in a high-speed fight for freedom from a tyrannical warlord."
  },
  {
    id: 14,
    title: "John Wick",
    type: "Movie",
    year: "2014",
    rating: "93% Match",
    maturity: "R",
    seasons: "1h 41m",
    genre: "Action",
    poster: poster("/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg"),
    backdrop: backdrop("/mFbS5TwN95BcSEfiztdchLgTQ0v.jpg"),
    trailer: "C0BMx-qxsP4",
    cast: "Keanu Reeves, Michael Nyqvist, Alfie Allen",
    description: "An ex-hitman comes out of retirement to track down the gangsters who took everything from him."
  },
  {
    id: 15,
    title: "Top Gun: Maverick",
    type: "Movie",
    year: "2022",
    rating: "97% Match",
    maturity: "PG-13",
    seasons: "2h 11m",
    genre: "Action Drama",
    poster: poster("/62HCnUTziyWcpDaBO2i1DX17ljH.jpg"),
    backdrop: backdrop("/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg"),
    trailer: "giXco2jaZ_4",
    cast: "Tom Cruise, Miles Teller, Jennifer Connelly",
    description: "After more than thirty years of service, Maverick trains a new detachment of elite pilots for a mission unlike anything they have faced."
  },
  {
    id: 16,
    title: "Spider-Man: Across the Spider-Verse",
    type: "Movie",
    year: "2023",
    rating: "98% Match",
    maturity: "PG",
    seasons: "2h 20m",
    genre: "Animation Action",
    poster: poster("/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg"),
    backdrop: backdrop("/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg"),
    trailer: "cqGjhVJWtEg",
    cast: "Shameik Moore, Hailee Steinfeld, Oscar Isaac",
    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence."
  },
  {
    id: 17,
    title: "Oppenheimer",
    type: "Movie",
    year: "2023",
    rating: "96% Match",
    maturity: "R",
    seasons: "3h",
    genre: "Historical Drama",
    poster: poster("/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg"),
    backdrop: backdrop("/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg"),
    trailer: "uYPbbksJxIg",
    cast: "Cillian Murphy, Emily Blunt, Robert Downey Jr.",
    description: "The story of J. Robert Oppenheimer and the race to build the atomic bomb reshapes history and his own conscience."
  },
  {
    id: 18,
    title: "Barbie",
    type: "Movie",
    year: "2023",
    rating: "92% Match",
    maturity: "PG-13",
    seasons: "1h 54m",
    genre: "Comedy",
    poster: poster("/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg"),
    backdrop: backdrop("/nHf61UzkfFno5X1ofIhugCPus2R.jpg"),
    trailer: "pBk4NYhWNMM",
    cast: "Margot Robbie, Ryan Gosling, America Ferrera",
    description: "Barbie and Ken journey from Barbie Land to the real world and discover that perfection is much more complicated than it looks."
  },
  {
    id: 19,
    title: "Joker",
    type: "Movie",
    year: "2019",
    rating: "93% Match",
    maturity: "R",
    seasons: "2h 2m",
    genre: "Drama",
    poster: poster("/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"),
    backdrop: backdrop("/hO7KbdvGOtDdeg0W4Y5nKEHeDDh.jpg"),
    trailer: "zAGVQLHvwOY",
    cast: "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
    description: "A struggling comedian descends into madness and becomes a symbol of chaos in a city that has abandoned him."
  },
  {
    id: 20,
    title: "Parasite",
    type: "Movie",
    year: "2019",
    rating: "98% Match",
    maturity: "R",
    seasons: "2h 12m",
    genre: "Dark Comedy",
    poster: poster("/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"),
    backdrop: backdrop("/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg"),
    trailer: "5xH0HfJHsaY",
    cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    description: "Greed and class discrimination threaten a newly formed relationship between the wealthy Park family and the destitute Kim clan."
  },
  {
    id: 21,
    title: "Pulp Fiction",
    type: "Movie",
    year: "1994",
    rating: "96% Match",
    maturity: "R",
    seasons: "2h 34m",
    genre: "Crime",
    poster: poster("/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"),
    backdrop: backdrop("/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg"),
    trailer: "s7EdQ4FqbhY",
    cast: "John Travolta, Uma Thurman, Samuel L. Jackson",
    description: "The lives of criminals, a boxer, a gangster's wife and two hitmen intertwine in four tales of violence and redemption."
  },
  {
    id: 22,
    title: "The Godfather",
    type: "Movie",
    year: "1972",
    rating: "98% Match",
    maturity: "R",
    seasons: "2h 55m",
    genre: "Crime Drama",
    poster: poster("/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"),
    backdrop: backdrop("/tmU7GeKVybMWFButWEGl2M4GeiP.jpg"),
    trailer: "UaVTIH8mujA",
    cast: "Marlon Brando, Al Pacino, James Caan",
    description: "The aging patriarch of an organized crime dynasty transfers control of his empire to his reluctant son."
  },
  {
    id: 23,
    title: "Fight Club",
    type: "Movie",
    year: "1999",
    rating: "95% Match",
    maturity: "R",
    seasons: "2h 19m",
    genre: "Drama",
    poster: poster("/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"),
    backdrop: backdrop("/hZkgoQYus5vegHoetLkCJzb17zJ.jpg"),
    trailer: "SUXWAEX2jlg",
    cast: "Brad Pitt, Edward Norton, Helena Bonham Carter",
    description: "An insomniac office worker and a charismatic soap maker form an underground club that evolves into something dangerous."
  },
  {
    id: 24,
    title: "The Shawshank Redemption",
    type: "Movie",
    year: "1994",
    rating: "99% Match",
    maturity: "R",
    seasons: "2h 22m",
    genre: "Drama",
    poster: poster("/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"),
    backdrop: backdrop("/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg"),
    trailer: "6hB3S9bIaco",
    cast: "Tim Robbins, Morgan Freeman, Bob Gunton",
    description: "Two imprisoned men bond over years, finding solace and eventual redemption through acts of common decency."
  },
  {
    id: 25,
    title: "Knives Out",
    type: "Movie",
    year: "2019",
    rating: "91% Match",
    maturity: "PG-13",
    seasons: "2h 11m",
    genre: "Mystery Comedy",
    poster: poster("/pThyQovXQrw2m0s9x82twj48Jq4.jpg"),
    backdrop: backdrop("/4HWAQu28e2yaWrtupFPGFkdNU7V.jpg"),
    trailer: "qGqiHJTsRkQ",
    cast: "Daniel Craig, Chris Evans, Ana de Armas",
    description: "A detective investigates the death of a patriarch after a family gathering, where everyone has something to hide."
  },
  {
    id: 26,
    title: "Everything Everywhere All at Once",
    type: "Movie",
    year: "2022",
    rating: "94% Match",
    maturity: "R",
    seasons: "2h 20m",
    genre: "Comedy Action",
    poster: poster("/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg"),
    backdrop: backdrop("/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg"),
    trailer: "wxN1T1uxQ2g",
    cast: "Michelle Yeoh, Stephanie Hsu, Ke Huy Quan",
    description: "A worn-out laundromat owner is swept into an insane multiverse adventure where only she can save existence."
  },
  {
    id: 27,
    title: "The Hangover",
    type: "Movie",
    year: "2009",
    rating: "88% Match",
    maturity: "R",
    seasons: "1h 40m",
    genre: "Comedy",
    poster: poster("/uluhlXubGu1VxU63X9VHCLWDAYP.jpg"),
    backdrop: backdrop("/A0WKbRIojF9DUWG4XLCmg5JK6I5.jpg"),
    trailer: "tcdUhdOlz9M",
    cast: "Bradley Cooper, Ed Helms, Zach Galifianakis",
    description: "Three friends wake up from a wild Las Vegas bachelor party with no memory and a missing groom."
  },
  {
    id: 28,
    title: "Superbad",
    type: "Movie",
    year: "2007",
    rating: "89% Match",
    maturity: "R",
    seasons: "1h 53m",
    genre: "Comedy",
    poster: poster("/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg"),
    backdrop: backdrop("/giYuvpmpZbwkudxYKaOaTFl3XWz.jpg"),
    trailer: "4eaZ_48ZYog",
    cast: "Jonah Hill, Michael Cera, Christopher Mintz-Plasse",
    description: "Two inseparable best friends try to make the most of one last party before graduation changes everything."
  },
  {
    id: 29,
    title: "Get Out",
    type: "Movie",
    year: "2017",
    rating: "95% Match",
    maturity: "R",
    seasons: "1h 44m",
    genre: "Horror",
    poster: poster("/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg"),
    backdrop: backdrop("/tY0GeyVtK9igdL1c2yu9Bua5rW1.jpg"),
    trailer: "DzfpyUB60YY",
    cast: "Daniel Kaluuya, Allison Williams, Bradley Whitford",
    description: "A young Black man visits his white girlfriend's family estate and uncovers a disturbing secret."
  },
  {
    id: 30,
    title: "A Quiet Place",
    type: "Movie",
    year: "2018",
    rating: "92% Match",
    maturity: "PG-13",
    seasons: "1h 30m",
    genre: "Horror",
    poster: poster("/nAU74GmpUk7t5iklEp3bufwDq4n.jpg"),
    backdrop: backdrop("/roYyPiQDQKmIKUEhO912693tSja.jpg"),
    trailer: "WR7cc5t7tv8",
    cast: "Emily Blunt, John Krasinski, Millicent Simmonds",
    description: "A family must live in silence to avoid mysterious creatures that hunt by sound."
  },
  {
    id: 31,
    title: "It",
    type: "Movie",
    year: "2017",
    rating: "90% Match",
    maturity: "R",
    seasons: "2h 15m",
    genre: "Horror",
    poster: poster("/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg"),
    backdrop: backdrop("/tcheoA2nPATCm2vvXw2hVQoaEFD.jpg"),
    trailer: "FnCdOQsX5kc",
    cast: "Bill Skarsgard, Jaeden Martell, Finn Wolfhard",
    description: "A group of bullied kids unite to confront a shape-shifting monster that takes the form of a terrifying clown."
  },
  {
    id: 32,
    title: "The Conjuring",
    type: "Movie",
    year: "2013",
    rating: "91% Match",
    maturity: "R",
    seasons: "1h 52m",
    genre: "Horror",
    poster: poster("/wVYREutTvI2tmxr6ujrHT704wGF.jpg"),
    backdrop: backdrop("/qi6Edc1OPcyENecGtz8TF0DUr9e.jpg"),
    trailer: "k10ETZ41q5o",
    cast: "Vera Farmiga, Patrick Wilson, Lili Taylor",
    description: "Paranormal investigators help a family terrorized by a dark presence in a secluded farmhouse."
  }
];

const rows = [
  { title: "Trending Now", ids: [1, 2, 4, 5, 17, 18, 16, 10, 15, 25] },
  { title: "Top 10 in Your Country", ids: [4, 1, 17, 18, 2, 16, 8, 10, 15, 5], numbered: true },
  { title: "Popular on Netflix", ids: [6, 3, 5, 8, 9, 11, 12, 20, 21, 24] },
  { title: "Continue Watching", ids: [1, 6, 10, 14, 25, 29, 16, 4], progress: true },
  { title: "Action Movies", ids: [7, 8, 10, 12, 13, 14, 15, 16, 11, 17] },
  { title: "Drama", ids: [6, 9, 17, 19, 20, 22, 23, 24, 5, 3] },
  { title: "Comedies", ids: [18, 25, 26, 27, 28, 20, 21, 16, 6, 2] },
  { title: "Horror", ids: [1, 2, 29, 30, 31, 32, 4, 3, 19, 5] },
  { title: "Award-Winning Favorites", ids: [17, 20, 22, 24, 9, 8, 7, 26, 23, 21] }
];

const byId = new Map(titles.map((item) => [item.id, item]));
const heroItems = [titles[0], titles[1], titles[3], titles[9], titles[16]];
let currentHero = 0;
let heroTimer;

const rowsEl = document.getElementById("rows");
const heroBackdrop = document.getElementById("heroBackdrop");
const heroTitle = document.getElementById("heroTitle");
const heroMeta = document.getElementById("heroMeta");
const heroDescription = document.getElementById("heroDescription");
const heroInfo = document.getElementById("heroInfo");
const heroPlay = document.getElementById("heroPlay");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const resultsGrid = document.getElementById("resultsGrid");
const resultCount = document.getElementById("resultCount");
const siteHeader = document.getElementById("siteHeader");
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");
const menuToggle = document.getElementById("menuToggle");
const mobilePanel = document.getElementById("mobilePanel");
const profileButton = document.getElementById("profileButton");
const profileMenu = document.getElementById("profileMenu");

function metaLine(item) {
  return `${item.year} - ${item.maturity} - ${item.seasons} - ${item.genre}`;
}

function iconPlay() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z"/></svg>';
}

function createPosterCard(item, options = {}) {
  const card = document.createElement("button");
  card.className = "poster-card";
  card.type = "button";
  card.setAttribute("aria-label", `Open details for ${item.title}`);
  card.innerHTML = `
    <img src="${item.poster}" alt="${item.title} poster" loading="lazy">
    <span class="poster-overlay">
      <span class="poster-play">${iconPlay()}</span>
      <span class="poster-title">${item.title}</span>
      <span class="poster-rating">${item.rating}</span>
    </span>
    ${options.progress ? `<span class="progress"><span style="width:${options.progress}%"></span></span>` : ""}
  `;
  card.addEventListener("click", () => openModal(item));
  return card;
}

function renderRows() {
  rowsEl.innerHTML = "";
  rows.forEach((row, index) => {
    const section = document.createElement("section");
    section.className = "content-row";
    section.id = row.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const trackId = `track-${index}`;
    section.innerHTML = `
      <div class="row-header">
        <h2>${row.title}</h2>
      </div>
      <div class="row-wrap">
        <button class="row-arrow left" type="button" aria-label="Scroll ${row.title} left" data-dir="-1" data-target="${trackId}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.4 5 8.4 12l7 7-1.8 1.8L4.8 12l8.8-8.8L15.4 5Z"/></svg>
        </button>
        <div class="poster-track" id="${trackId}" tabindex="0"></div>
        <button class="row-arrow right" type="button" aria-label="Scroll ${row.title} right" data-dir="1" data-target="${trackId}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.6 19 7-7-7-7 1.8-1.8 8.8 8.8-8.8 8.8L8.6 19Z"/></svg>
        </button>
      </div>
    `;

    const track = section.querySelector(".poster-track");
    row.ids.map((id) => byId.get(id)).forEach((item, itemIndex) => {
      const progress = row.progress ? 18 + ((itemIndex * 13) % 72) : 0;
      track.appendChild(createPosterCard(item, { progress }));
    });
    rowsEl.appendChild(section);
  });
}

function setHero(item) {
  heroBackdrop.style.backgroundImage = `url("${item.backdrop}")`;
  heroTitle.textContent = item.title;
  heroMeta.textContent = metaLine(item);
  heroDescription.textContent = item.description;
  heroInfo.onclick = () => openModal(item);
  heroPlay.onclick = () => openModal(item, true);
}

function startHeroRotation() {
  setHero(heroItems[currentHero]);
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    currentHero = (currentHero + 1) % heroItems.length;
    setHero(heroItems[currentHero]);
  }, 6500);
}

function openModal(item, autoplay = false) {
  document.getElementById("modalImage").src = item.poster;
  document.getElementById("modalImage").alt = `${item.title} poster`;
  document.getElementById("modalTrailer").src = `https://www.youtube.com/embed/${item.trailer}?rel=0&modestbranding=1${autoplay ? "&autoplay=1" : ""}`;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalMeta").textContent = `${item.rating} - ${metaLine(item)} - ${item.type}`;
  document.getElementById("modalDescription").textContent = item.description;
  document.getElementById("modalCast").textContent = `Cast: ${item.cast}`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
  document.getElementById("modalTrailer").src = "";
  document.body.style.overflow = "";
}

function filterTitles(query) {
  const value = query.trim().toLowerCase();
  if (!value) {
    searchResults.hidden = true;
    rowsEl.hidden = false;
    return;
  }

  const matches = titles.filter((item) => {
    const haystack = `${item.title} ${item.genre} ${item.cast} ${item.type} ${item.year}`.toLowerCase();
    return haystack.includes(value);
  });

  resultsGrid.innerHTML = "";
  matches.forEach((item) => resultsGrid.appendChild(createPosterCard(item)));
  resultCount.textContent = `${matches.length} ${matches.length === 1 ? "title" : "titles"} found`;
  searchResults.hidden = false;
  rowsEl.hidden = true;
}

function scrollTrack(button) {
  const track = document.getElementById(button.dataset.target);
  const distance = track.clientWidth * 0.82 * Number(button.dataset.dir);
  track.scrollBy({ left: distance, behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const arrow = event.target.closest(".row-arrow");
  if (arrow) scrollTrack(arrow);

  if (!event.target.closest(".profile-wrap")) {
    profileMenu.classList.remove("open");
    profileButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 18);
});

searchInput.addEventListener("input", (event) => filterTitles(event.target.value));

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobilePanel.classList.toggle("open", !isOpen);
});

mobilePanel.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    menuToggle.setAttribute("aria-expanded", "false");
    mobilePanel.classList.remove("open");
  }
});

profileButton.addEventListener("click", () => {
  const open = !profileMenu.classList.contains("open");
  profileMenu.classList.toggle("open", open);
  profileButton.setAttribute("aria-expanded", String(open));
});

renderRows();
startHeroRotation();
