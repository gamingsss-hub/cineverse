
const params = new URLSearchParams(window.location.search);

const title = params.get("title") || "Unknown Title";
const type = params.get("type") || "Movie";

const imageBase = "https://image.tmdb.org/t/p/w500";
const placeholder = "https://placehold.co/500x750/171d2c/a89bff?text=CineVerse";

// COMPLETE CINEVERSE LIBRARY
const library = {

  // MOVIES
  "Inception": {
    year:"2010", rating:"8.8",
    genre:"Sci-Fi / Thriller",
    poster:"/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    overview:"A skilled thief enters people's dreams to steal secrets, but his latest mission challenges everything he knows."
  },

  "Interstellar": {
    year:"2014", rating:"8.7",
    genre:"Sci-Fi / Drama",
    poster:"/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    overview:"A team of explorers travels beyond our galaxy in search of a future for humanity."
  },

  "Dune: Part Two": {
    year:"2024", rating:"8.5",
    genre:"Adventure / Sci-Fi",
    poster:"/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    overview:"Paul Atreides joins the Fremen while facing his destiny on the desert planet Arrakis."
  },

  "The Batman": {
    year:"2022", rating:"7.8",
    genre:"Crime / Drama",
    poster:"/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    overview:"Batman investigates corruption and a mysterious criminal threatening Gotham City."
  },

  "Top Gun: Maverick": {
    year:"2022", rating:"8.2",
    genre:"Action / Drama",
    poster:"/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    overview:"Maverick returns to train a new generation of pilots for a dangerous mission."
  },

  "Oppenheimer": {
    year:"2023", rating:"8.1",
    genre:"Biography / Drama",
    poster:"/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    overview:"The story of physicist J. Robert Oppenheimer and his role in the development of the atomic bomb."
  },

  // WEB SERIES
  "Stranger Things": {
    year:"2016", rating:"8.6",
    genre:"Mystery / Fantasy",
    poster:"/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    overview:"A group of friends encounters mysterious events and supernatural secrets in Hawkins."
  },

  "The Last of Us": {
    year:"2023", rating:"8.6",
    genre:"Drama / Adventure",
    poster:"/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg",
    overview:"Joel and Ellie travel through a dangerous world while forming an unexpected bond."
  },

  "Wednesday": {
    year:"2022", rating:"8.4",
    genre:"Comedy / Mystery",
    poster:"/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    overview:"Wednesday Addams investigates mysterious events at Nevermore Academy."
  },

  "The Witcher": {
    year:"2019", rating:"8.0",
    genre:"Fantasy / Action",
    poster:"/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg",
    overview:"Geralt of Rivia navigates a dangerous fantasy world filled with monsters and magic."
  },

  "Dark": {
    year:"2017", rating:"8.7",
    genre:"Sci-Fi / Mystery",
    poster:"/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    overview:"A missing child leads four families into a mysterious journey through time."
  },

  "The Mandalorian": {
    year:"2019", rating:"8.5",
    genre:"Sci-Fi / Adventure",
    poster:"/eU1i6eRx4UGmC9360fShDnh5x7C.jpg",
    overview:"A lone bounty hunter travels across the Star Wars galaxy on unexpected adventures."
  },

  // ANIME
  "Your Name": {
    year:"2016", rating:"8.4",
    genre:"Romance / Fantasy",
    poster:"/q719jXXEzOoYaps6gutv9LhZBOQ.jpg",
    overview:"Two teenagers mysteriously begin switching bodies and discover an extraordinary connection."
  },

  "Spirited Away": {
    year:"2001", rating:"8.5",
    genre:"Fantasy / Adventure",
    poster:"/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    overview:"A young girl enters a magical world filled with mysterious spirits and adventures."
  },

  "Suzume": {
    year:"2022", rating:"7.8",
    genre:"Adventure / Fantasy",
    poster:"/vIeu8WysZrTSFb2uhPViKjX9EcC.jpg",
    overview:"A young girl travels across Japan to close mysterious doors causing disasters."
  },

  "A Silent Voice": {
    year:"2016", rating:"8.1",
    genre:"Drama",
    poster:"/tuFaWiqX0TXoWu7DGNcmX3UW7sT.jpg",
    overview:"A former bully tries to reconnect with a deaf girl and make amends for his past."
  },

  "Weathering With You": {
    year:"2019", rating:"7.9",
    genre:"Romance / Fantasy",
    poster:"/qgrk7r1fV4IjuoeiGS5HOhXNdLJ.jpg",
    overview:"A boy meets a girl who has the extraordinary ability to influence the weather."
  },

  "Princess Mononoke": {
    year:"1997", rating:"8.3",
    genre:"Fantasy / Adventure",
    poster:"/cMYCDADoLKLbB83g4WnJegaZimC.jpg",
    overview:"A young warrior becomes involved in a conflict between humans and the forest spirits."
  },

  // K-DRAMA
  "Squid Game": {
    year:"2021", rating:"8.0",
    genre:"Thriller / Drama",
    poster:"/1QdXdRYfktUSONkl1oD5gc6Be0s.jpg",
    overview:"People facing financial difficulties enter a mysterious competition with enormous stakes."
  },

  "Crash Landing on You": {
    year:"2019", rating:"8.7",
    genre:"Romance / Drama",
    poster:"",
    overview:"A South Korean businesswoman unexpectedly lands in North Korea and meets an army officer."
  },

  "All of Us Are Dead": {
    year:"2022", rating:"7.5",
    genre:"Thriller / Drama",
    poster:"",
    overview:"Students struggle to survive when a mysterious outbreak spreads through their school."
  },

  "Kingdom": {
    year:"2019", rating:"8.3",
    genre:"Action / Horror",
    poster:"",
    overview:"A crown prince investigates a mysterious plague threatening his kingdom."
  },

  "Sweet Home": {
    year:"2020", rating:"7.3",
    genre:"Fantasy / Thriller",
    poster:"",
    overview:"Residents of an apartment building face terrifying supernatural events."
  },

  "The Glory": {
    year:"2022", rating:"8.2",
    genre:"Drama / Thriller",
    poster:"",
    overview:"A woman carefully plans to confront the people responsible for her painful school years."
  }

};

// FIND SELECTED TITLE
const item = library[title];

// PAGE ELEMENTS
const poster = document.getElementById("detail-poster");
const heading = document.getElementById("detail-title");
const year = document.getElementById("detail-year");
const rating = document.getElementById("detail-rating");
const genre = document.getElementById("detail-genre");
const overview = document.getElementById("detail-overview");
const typeElement = document.getElementById("detail-type");

// DISPLAY DETAILS
if (item) {

  document.title = title + " | CineVerse";

  heading.textContent = title;
  year.textContent = item.year;
  rating.textContent = "★ " + item.rating;
  genre.textContent = item.genre;
  overview.textContent = item.overview;
  typeElement.textContent = type;

  poster.alt = title + " poster";
  poster.src = item.poster ? imageBase + item.poster : placeholder;

} else {

  heading.textContent = title;
  year.textContent = "Details unavailable";
  rating.textContent = "★ Not available";
  genre.textContent = type;
  overview.textContent = "Information about this title will be added soon.";

  poster.src = placeholder;
}

// ==================================
// WATCHLIST SYSTEM
// ==================================

const STORAGE_KEY = "cineverse-watchlist";

function getWatchlist() {

  try {

    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(saved)) return [];

    // Convert old string-based data into objects
    return saved.map(entry => {

      if (typeof entry === "string") {

        const oldItem = library[entry];

        return {
          title: entry,
          type: "Movie",
          poster: oldItem?.poster || "",
          rating: oldItem?.rating || "",
          year: oldItem?.year || ""
        };

      }

      return entry;

    }).filter(entry => entry && typeof entry.title === "string");

  } catch (error) {

    console.error("Watchlist loading error:", error);
    return [];

  }

}

function saveWatchlist() {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(watchlist)
  );

}

let watchlist = getWatchlist();

// Save migrated data in new format
saveWatchlist();

const listBtn = document.getElementById("list-btn");

function isInWatchlist() {

  return watchlist.some(entry =>
    entry.title === title && entry.type === type
  );

}

function updateButton() {

  if (!listBtn) return;

  if (isInWatchlist()) {

    listBtn.textContent = "✓ Added to My List";
    listBtn.classList.add("added");

  } else {

    listBtn.textContent = "＋ My List";
    listBtn.classList.remove("added");

  }

}

updateButton();

if (listBtn) {

  listBtn.addEventListener("click", () => {

    if (isInWatchlist()) {

      watchlist = watchlist.filter(entry =>
        !(entry.title === title && entry.type === type)
      );

    } else {

      const newItem = {

        title: title,
        type: type,
        poster: item?.poster || "",
        rating: item?.rating || "",
        year: item?.year || ""

      };

      watchlist.push(newItem);

    }

    saveWatchlist();
    updateButton();

  });

}

// ==================================
// SIMILAR TITLES
// ==================================

const similarRow = document.getElementById("similar-row");

if (similarRow && item) {

  const similar = Object.entries(library)
    .filter(([name, data]) =>
      name !== title &&
      data.genre.split(" / ").some(g =>
        item.genre.includes(g)
      )
    )
    .slice(0, 6);

  similarRow.innerHTML = similar.map(([name, data]) => `

    <article class="poster-card"
      tabindex="0"
      role="link"
      data-title="${name}"
      data-type="${type}">

      <div class="poster-art">

        <img
          src="${data.poster ? imageBase + data.poster : placeholder}"
          alt="${name} poster"
          loading="lazy">

        <span class="poster-rating">★ ${data.rating}</span>
        <span class="poster-play">▶</span>

      </div>

      <h3>${name}</h3>
      <div class="card-meta">${data.year} · ${data.genre}</div>

    </article>

  `).join("");

  similarRow.addEventListener("click", event => {

    const card = event.target.closest(".poster-card");

    if (!card) return;

    const url = new URL("details.html", window.location.href);

    url.searchParams.set("title", card.dataset.title);
    url.searchParams.set("type", card.dataset.type);

    window.location.href = url.href;

  });

}

// ==================================
// TRAILER BUTTON
// ==================================

// WATCH PAGE NAVIGATION
document.getElementById("watch-btn")?.addEventListener("click", () => {

  const url = new URL("watch.html", window.location.href);

  url.searchParams.set("title", title);
  url.searchParams.set("type", type);

  window.location.href = url.href;

});
