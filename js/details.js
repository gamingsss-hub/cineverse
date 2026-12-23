
const params = new URLSearchParams(window.location.search);

const requestedTitle = params.get("title") || "";
const requestedId = params.get("id") || "";
const requestedType = params.get("type") || "Movie";

const imageBase = "https://image.tmdb.org/t/p/w500";
const placeholder = "https://placehold.co/500x750/171d2c/a89bff?text=CineVerse";

const main = document.getElementById("detail-poster");
const heading = document.getElementById("detail-title");
const year = document.getElementById("detail-year");
const rating = document.getElementById("detail-rating");
const genre = document.getElementById("detail-genre");
const overview = document.getElementById("detail-overview");
const typeElement = document.getElementById("detail-type");
const similarRow = document.getElementById("similar-row");
const listBtn = document.getElementById("list-btn");
const watchBtn = document.getElementById("watch-btn");

let currentItem = null;
let allItems = [];

// ----------------------------------
// OLD LIBRARY FALLBACK
// ----------------------------------

const library = {
  "Inception": {
    year:"2010", rating:"8.8", genre:"Sci-Fi / Thriller",
    poster:"/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    overview:"A skilled thief enters people's dreams to steal secrets, but his latest mission challenges everything he knows."
  },
  "Interstellar": {
    year:"2014", rating:"8.7", genre:"Sci-Fi / Drama",
    poster:"/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    overview:"A team of explorers travels beyond our galaxy in search of a future for humanity."
  },
  "Dune: Part Two": {
    year:"2024", rating:"8.5", genre:"Adventure / Sci-Fi",
    poster:"/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    overview:"Paul Atreides joins the Fremen while facing his destiny on Arrakis."
  },
  "The Batman": {
    year:"2022", rating:"7.8", genre:"Crime / Drama",
    poster:"/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    overview:"Batman investigates corruption and a mysterious criminal threatening Gotham City."
  },
  "Top Gun: Maverick": {
    year:"2022", rating:"8.2", genre:"Action / Drama",
    poster:"/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    overview:"Maverick returns to train a new generation of pilots."
  },
  "Oppenheimer": {
    year:"2023", rating:"8.1", genre:"Biography / Drama",
    poster:"/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    overview:"The story of physicist J. Robert Oppenheimer."
  },
  "Stranger Things": {
    year:"2016", rating:"8.6", genre:"Mystery / Fantasy",
    poster:"/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    overview:"A group of friends encounters mysterious supernatural events in Hawkins."
  },
  "The Last of Us": {
    year:"2023", rating:"8.6", genre:"Drama / Adventure",
    poster:"/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg",
    overview:"Joel and Ellie travel through a dangerous world."
  },
  "Wednesday": {
    year:"2022", rating:"8.4", genre:"Comedy / Mystery",
    poster:"/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    overview:"Wednesday Addams investigates mysterious events at Nevermore Academy."
  },
  "The Witcher": {
    year:"2019", rating:"8.0", genre:"Fantasy / Action",
    poster:"/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg",
    overview:"Geralt of Rivia navigates a fantasy world filled with monsters and magic."
  },
  "Dark": {
    year:"2017", rating:"8.7", genre:"Sci-Fi / Mystery",
    poster:"/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    overview:"A missing child leads four families into a mysterious journey through time."
  },
  "The Mandalorian": {
    year:"2019", rating:"8.5", genre:"Sci-Fi / Adventure",
    poster:"/eU1i6eRx4UGmC9360fShDnh5x7C.jpg",
    overview:"A lone bounty hunter travels across the Star Wars galaxy."
  },
  "Your Name": {
    year:"2016", rating:"8.4", genre:"Romance / Fantasy",
    poster:"/q719jXXEzOoYaps6gutv9LhZBOQ.jpg",
    overview:"Two teenagers mysteriously begin switching bodies."
  },
  "Spirited Away": {
    year:"2001", rating:"8.5", genre:"Fantasy / Adventure",
    poster:"/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    overview:"A young girl enters a magical world filled with spirits."
  },
  "Suzume": {
    year:"2022", rating:"7.8", genre:"Adventure / Fantasy",
    poster:"/vIeu8WysZrTSFb2uhPViKjX9EcC.jpg",
    overview:"A young girl travels across Japan to close mysterious doors."
  },
  "A Silent Voice": {
    year:"2016", rating:"8.1", genre:"Drama",
    poster:"/tuFaWiqX0TXoWu7DGNcmX3UW7sT.jpg",
    overview:"A former bully tries to reconnect with a deaf girl."
  },
  "Weathering With You": {
    year:"2019", rating:"7.9", genre:"Romance / Fantasy",
    poster:"/qgrk7r1fV4IjuoeiGS5HOhXNdLJ.jpg",
    overview:"A boy meets a girl with an extraordinary ability to influence the weather."
  },
  "Princess Mononoke": {
    year:"1997", rating:"8.3", genre:"Fantasy / Adventure",
    poster:"/cMYCDADoLKLbB83g4WnJegaZimC.jpg",
    overview:"A young warrior becomes involved in a conflict between humans and forest spirits."
  },
  "Squid Game": {
    year:"2021", rating:"8.0", genre:"Thriller / Drama",
    poster:"/1QdXdRYfktUSONkl1oD5gc6Be0s.jpg",
    overview:"People facing financial difficulties enter a mysterious competition."
  },
  "Crash Landing on You": {
    year:"2019", rating:"8.7", genre:"Romance / Drama",
    poster:"",
    overview:"A South Korean businesswoman unexpectedly lands in North Korea."
  },
  "All of Us Are Dead": {
    year:"2022", rating:"7.5", genre:"Thriller / Drama",
    poster:"",
    overview:"Students struggle to survive a mysterious outbreak."
  },
  "Kingdom": {
    year:"2019", rating:"8.3", genre:"Action / Horror",
    poster:"",
    overview:"A crown prince investigates a mysterious plague."
  },
  "Sweet Home": {
    year:"2020", rating:"7.3", genre:"Fantasy / Thriller",
    poster:"",
    overview:"Residents of an apartment building face supernatural events."
  },
  "The Glory": {
    year:"2022", rating:"8.2", genre:"Drama / Thriller",
    poster:"",
    overview:"A woman plans to confront people responsible for her painful past."
  }
};

// ----------------------------------
// HELPERS
// ----------------------------------

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}

function getPoster(path) {
  if (!path) return placeholder;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return imageBase + (path.startsWith("/") ? path : "/" + path);
}

function getCategory(item) {
  return String(item.category || item.type || "Movie");
}

function getGenres(item) {
  return String(item.genre || "")
    .toLowerCase()
    .split(/[\/,]/)
    .map(g => g.trim())
    .filter(Boolean);
}

// ----------------------------------
// WATCHLIST
// ----------------------------------

const STORAGE_KEY = "cineverse-watchlist";

function getWatchlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    if (!Array.isArray(saved)) return [];

    return saved.map(entry => {
      if (typeof entry === "string") {
        return {
          title: entry,
          type: "Movie",
          poster: "",
          rating: "",
          year: ""
        };
      }
      return entry;
    }).filter(entry => entry && typeof entry.title === "string");

  } catch (error) {
    console.error("Watchlist error:", error);
    return [];
  }
}

let watchlist = getWatchlist();

function saveWatchlist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
}

function isInWatchlist() {
  return watchlist.some(entry =>
    entry.title === currentItem.title &&
    entry.type === getCategory(currentItem)
  );
}

function updateWatchlistButton() {
  if (!listBtn || !currentItem) return;

  const saved = isInWatchlist();

  listBtn.textContent = saved
    ? "✓ Added to My List"
    : "＋ My List";

  listBtn.classList.toggle("added", saved);
}

listBtn?.addEventListener("click", () => {
  if (!currentItem) return;

  if (isInWatchlist()) {
    watchlist = watchlist.filter(entry =>
      !(entry.title === currentItem.title &&
        entry.type === getCategory(currentItem))
    );
  } else {
    watchlist.push({
      title: currentItem.title,
      type: getCategory(currentItem),
      poster: currentItem.poster || "",
      rating: currentItem.rating || "",
      year: currentItem.year || ""
    });
  }

  saveWatchlist();
  updateWatchlistButton();
});

// ----------------------------------
// SIMILAR TITLES
// ----------------------------------

function renderSimilar() {
  if (!similarRow || !currentItem) return;

  const currentGenres = getGenres(currentItem);

  const similar = allItems
    .filter(item => {
      if (item.title === currentItem.title) return false;

      if (getCategory(item).toLowerCase() !==
          getCategory(currentItem).toLowerCase()) return false;

      return getGenres(item).some(g => currentGenres.includes(g));
    })
    .slice(0, 8);

  if (!similar.length) {
    similarRow.innerHTML = "<p>No similar titles available yet.</p>";
    return;
  }

  similarRow.innerHTML = similar.map(item => `
    <article class="poster-card"
      tabindex="0"
      role="link"
      data-title="${safe(item.title)}"
      data-type="${safe(getCategory(item))}">

      <div class="poster-art">
        <img
          src="${safe(getPoster(item.poster))}"
          alt="${safe(item.title)} poster"
          loading="lazy"
          onerror="this.src='${placeholder}'">

        <span class="poster-rating">
          ★ ${safe(item.rating || "N/A")}
        </span>

        <span class="poster-play">▶</span>
      </div>

      <h3>${safe(item.title)}</h3>
      <div class="card-meta">
        ${safe(item.year || "N/A")} · ${safe(item.genre || "")}
      </div>
    </article>
  `).join("");

  function openSimilar(card) {
    const url = new URL("details.html", window.location.href);
    url.searchParams.set("title", card.dataset.title);
    url.searchParams.set("type", card.dataset.type);
    window.location.href = url.href;
  }

  similarRow.addEventListener("click", event => {
    const card = event.target.closest(".poster-card");
    if (card) openSimilar(card);
  });

  similarRow.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const card = event.target.closest(".poster-card");
    if (!card) return;

    event.preventDefault();
    openSimilar(card);
  });
}

// ----------------------------------
// DISPLAY SELECTED TITLE
// ----------------------------------

function displayItem(item) {
  currentItem = item;

  const category = getCategory(item);

  document.title = `${item.title} | CineVerse`;

  heading.textContent = item.title;
  year.textContent = item.year || "N/A";
  rating.textContent = "★ " + (item.rating || "N/A");
  genre.textContent = item.genre || "Not specified";
  overview.textContent =
    item.description ||
    item.overview ||
    "Information about this title will be added soon.";

  typeElement.textContent = "CINEVERSE " + category.toUpperCase();

  main.src = getPoster(item.poster);
  main.alt = item.title + " poster";

  main.onerror = () => {
    main.src = placeholder;
  };

  updateWatchlistButton();
  renderSimilar();
}

// ----------------------------------
// LOAD CATALOGUE
// ----------------------------------

async function loadDetails() {
  try {
    let content = [];

    const response = await fetch("./js/content.json", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Content catalogue unavailable");
    }

    const data = await response.json();

    if (Array.isArray(data)) {
      content = data;
    }

    // Add old library entries as fallback
    const oldEntries = Object.entries(library).map(([title, item]) => ({
      title,
      category: title === "Stranger Things" ||
                title === "The Last of Us" ||
                title === "Wednesday" ||
                title === "The Witcher" ||
                title === "Dark" ||
                title === "The Mandalorian" ||
                title === "Squid Game" ||
                title === "Crash Landing on You" ||
                title === "All of Us Are Dead" ||
                title === "Kingdom" ||
                title === "Sweet Home" ||
                title === "The Glory"
                ? "Series" : "Movie",
      ...item
    }));

    // JSON entries take priority over old library
    allItems = [...oldEntries];

    content.forEach(item => {
      const index = allItems.findIndex(old =>
        old.title.toLowerCase() === String(item.title).toLowerCase() &&
        getCategory(old).toLowerCase() === getCategory(item).toLowerCase()
      );

      if (index >= 0) {
        allItems[index] = item;
      } else {
        allItems.push(item);
      }
    });

    let selected = null;

    if (requestedId) {
      selected = content.find(item =>
        String(item.id) === requestedId
      );
    }

    if (!selected && requestedTitle) {
      selected = allItems.find(item =>
        item.title.toLowerCase() === requestedTitle.toLowerCase() &&
        getCategory(item).toLowerCase() === requestedType.toLowerCase()
      );

      if (!selected) {
        selected = allItems.find(item =>
          item.title.toLowerCase() === requestedTitle.toLowerCase()
        );
      }
    }

    if (!selected) {
      heading.textContent = "Title Not Found";
      overview.textContent = "Return to CineVerse and select a title.";
      year.textContent = "";
      rating.textContent = "";
      genre.textContent = "";
      main.src = placeholder;
      if (similarRow) similarRow.innerHTML = "";
      return;
    }

    displayItem(selected);

  } catch (error) {
    console.error("CineVerse details error:", error);

    // Still allow the original library to work if JSON is unavailable
    allItems = Object.entries(library).map(([title, item]) => ({
      title,
      category: "Movie",
      ...item
    }));

    const fallback = allItems.find(item =>
      item.title.toLowerCase() === requestedTitle.toLowerCase()
    );

    if (fallback) {
      displayItem(fallback);
    } else {
      heading.textContent = "Unable to Load Title";
      overview.textContent = "Please check your content.json file and refresh.";
      main.src = placeholder;
    }
  }
}

// ----------------------------------
// WATCH PAGE
// ----------------------------------

watchBtn?.addEventListener("click", () => {
  if (!currentItem) return;

  const url = new URL("watch.html", window.location.href);
  url.searchParams.set("title", currentItem.title);
  url.searchParams.set("type", getCategory(currentItem));

  window.location.href = url.href;
});

// START
loadDetails();
