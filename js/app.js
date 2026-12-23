
const demo = {
  movies: [
    ["Inception","2010 · Sci-Fi / Thriller","/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg","8.8"],
    ["Interstellar","2014 · Sci-Fi / Drama","/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg","8.7"],
    ["Dune: Part Two","2024 · Adventure / Sci-Fi","/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg","8.5"],
    ["The Batman","2022 · Crime / Drama","/74xTEgt7R36Fpooo50r9T25onhq.jpg","7.8"],
    ["Top Gun: Maverick","2022 · Action / Drama","/62HCnUTziyWcpDaBO2i1DX17ljH.jpg","8.2"],
    ["Oppenheimer","2023 · Biography / Drama","/ptpr0kGAckfQkJeJIt8st5dglvd.jpg","8.1"]
  ],

  series: [
    ["Stranger Things","2016 · Mystery / Fantasy","/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg","8.6"],
    ["The Last of Us","2023 · Drama / Adventure","/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg","8.6"],
    ["Wednesday","2022 · Comedy / Mystery","/9PFonBhy4cQy7Jz20NpMygczOkv.jpg","8.4"],
    ["The Witcher","2019 · Fantasy / Action","/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg","8.0"],
    ["Dark","2017 · Sci-Fi / Mystery","/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg","8.7"],
    ["The Mandalorian","2019 · Sci-Fi / Adventure","/eU1i6eRx4UGmC9360fShDnh5x7C.jpg","8.5"]
  ],

  anime: [
    ["Your Name","2016 · Romance / Fantasy","/q719jXXEzOoYaps6gutv9LhZBOQ.jpg","8.4"],
    ["Spirited Away","2001 · Fantasy / Adventure","/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg","8.5"],
    ["Suzume","2022 · Adventure / Fantasy","/vIeu8WysZrTSFb2uhPViKjX9EcC.jpg","7.8"],
    ["A Silent Voice","2016 · Drama","/tuFaWiqX0TXoWu7DGNcmX3UW7sT.jpg","8.1"],
    ["Weathering With You","2019 · Romance / Fantasy","/qgrk7r1fV4IjuoeiGS5HOhXNdLJ.jpg","7.9"],
    ["Princess Mononoke","1997 · Fantasy / Adventure","/cMYCDADoLKLbB83g4WnJegaZimC.jpg","8.3"]
  ],

  kdrama: [
    ["Squid Game","2021 · Thriller / Drama","/1QdXdRYfktUSONkl1oD5gc6Be0s.jpg","8.0"],
    ["Crash Landing on You","2019 · Romance / Drama","","8.7"],
    ["All of Us Are Dead","2022 · Thriller / Drama","","7.5"],
    ["Kingdom","2019 · Action / Horror","","8.3"],
    ["Sweet Home","2020 · Fantasy / Thriller","","7.3"],
    ["The Glory","2022 · Drama / Thriller","","8.2"]
  ]
};

const imageBase = "https://image.tmdb.org/t/p/w500";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}

// Convert Admin Panel content into homepage card format
function addAdminContent(items) {
  if (!Array.isArray(items)) return;

  items.forEach(item => {
    if (!item || !item.title) return;

    const category = String(item.category || "").toLowerCase();

    let target;

    if (category === "movie") target = demo.movies;
    else if (category === "series") target = demo.series;
    else if (category === "anime") target = demo.anime;
    else if (category === "k-drama" || category === "kdrama") {
      target = demo.kdrama;
    }

    if (!target) return;

    // Avoid duplicate entries with the same title
    const exists = target.some(entry =>
      entry[0].toLowerCase() === String(item.title).toLowerCase()
    );

    if (exists) return;

    const meta = [
      item.year || "Year N/A",
      item.genre || "Uncategorized"
    ].join(" · ");

    target.push([
      String(item.title),
      meta,
      String(item.poster || ""),
      String(item.rating || "N/A")
    ]);
  });
}

// Render homepage rows
function renderRow(id, items, typeName) {
  const el = document.getElementById(id);
  if (!el) return;

  el.innerHTML = items.map(([title,meta,poster,rating]) => {
    const imageURL = poster
      ? (poster.startsWith("http") ? poster : imageBase + poster)
      : "";

    return `
      <article class="poster-card"
        tabindex="0"
        role="link"
        data-title="${escapeHTML(title)}"
        data-type="${escapeHTML(typeName)}">

        <div class="poster-art">
          ${imageURL ? `
            <img
              loading="lazy"
              src="${escapeHTML(imageURL)}"
              alt="${escapeHTML(title)} poster"
              onerror="this.style.display='none'">
          ` : ""}

          <span class="poster-rating">★ ${escapeHTML(rating)}</span>
          <span class="poster-play">▶</span>
        </div>

        <h3>${escapeHTML(title)}</h3>
        <div class="card-meta">${escapeHTML(meta)}</div>
      </article>
    `;
  }).join("");
}

function renderAllRows() {
  renderRow("movie-row", demo.movies, "Movie");
  renderRow("series-row", demo.series, "Series");
  renderRow("anime-row", demo.anime, "Anime");
  renderRow("kdrama-row", demo.kdrama, "K-Drama");
}

// Poster navigation
function setupPosterNavigation() {
  document.querySelectorAll(".poster-row").forEach(row => {

    row.addEventListener("click", event => {
      const card = event.target.closest(".poster-card");
      if (!card) return;

      const url = new URL("details.html", window.location.href);
      url.searchParams.set("title", card.dataset.title);
      url.searchParams.set("type", card.dataset.type);

      window.location.href = url.href;
    });

    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        const card = event.target.closest(".poster-card");
        if (card) {
          event.preventDefault();
          card.click();
        }
      }
    });

  });
}

// Search system
function setupSearch() {
  const panel = document.getElementById("search-panel");
  const searchInput = document.getElementById("site-search");
  const searchResults = document.getElementById("search-results");

  const searchToggle = document.getElementById("search-toggle");
  const searchClose = document.getElementById("search-close");

  if (searchToggle && panel) {
    searchToggle.addEventListener("click", () => {
      panel.classList.toggle("open");

      if (panel.classList.contains("open") && searchInput) {
        searchInput.focus();
      }
    });
  }

  if (searchClose && panel) {
    searchClose.addEventListener("click", () => {
      panel.classList.remove("open");
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();

      if (!q) {
        searchResults.innerHTML = "";
        return;
      }

      const all = [
        ...demo.movies.map(x => ({title:x[0],type:"Movie"})),
        ...demo.series.map(x => ({title:x[0],type:"Series"})),
        ...demo.anime.map(x => ({title:x[0],type:"Anime"})),
        ...demo.kdrama.map(x => ({title:x[0],type:"K-Drama"}))
      ];

      const results = all.filter(x =>
        x.title.toLowerCase().includes(q) ||
        x.type.toLowerCase().includes(q)
      );

      searchResults.innerHTML = results.length
        ? results.map(x => `
            <a class="search-result"
              href="details.html?title=${encodeURIComponent(x.title)}&type=${encodeURIComponent(x.type)}">
              ${escapeHTML(x.title)}
              <small>${escapeHTML(x.type)} ↗</small>
            </a>
          `).join("")
        : `<span class="search-result">No matches found</span>`;
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel) {
      panel.classList.remove("open");
    }
  });
}

// Mobile menu
function setupMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
      });
    });
  }
}

// Load exported Admin Panel library
async function loadAdminContent() {
  try {
    const response = await fetch("js/content.json", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Could not load content.json");
    }

    const content = await response.json();

    if (!Array.isArray(content)) {
      throw new Error("Invalid content.json format");
    }

    addAdminContent(content);

    console.log("CineVerse Admin Content Loaded:", content.length);

  } catch (error) {
    console.warn("Admin content could not be loaded:", error);
  }

  renderAllRows();
}

// Start website
async function initCineVerse() {
  await loadAdminContent();

  setupPosterNavigation();
  setupSearch();
  setupMobileMenu();
}

initCineVerse();
