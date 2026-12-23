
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


function renderRow(id, items, typeName) {
  const el = document.getElementById(id);
  if (!el) return;

  el.innerHTML = items.map(([title,meta,poster,rating]) => `
    <article class="poster-card"
      tabindex="0"
      role="link"
      data-title="${title}"
      data-type="${typeName}">

      <div class="poster-art">
        <img
          loading="lazy"
          src="${imageBase + poster}"
          alt="${title} poster"
          onerror="this.style.display='none'">

        <span class="poster-rating">★ ${rating}</span>
        <span class="poster-play">▶</span>
      </div>

      <h3>${title}</h3>
      <div class="card-meta">${meta}</div>
    </article>
  `).join("");
}


// Render all homepage sections
renderRow("movie-row", demo.movies, "Movie");
renderRow("series-row", demo.series, "Series");
renderRow("anime-row", demo.anime, "Anime");
renderRow("kdrama-row", demo.kdrama, "K-Drama");


document.querySelectorAll(".poster-row").forEach(row => {

  row.addEventListener("click", event => {

    const card = event.target.closest(".poster-card");
    if (!card) return;

    const title = card.dataset.title;
    const type = card.dataset.type;

    const url = new URL("details.html", window.location.href);

    url.searchParams.set("title", title);
    url.searchParams.set("type", type);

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

// SEARCH SYSTEM
const panel = document.getElementById("search-panel");
const searchInput = document.getElementById("site-search");

const searchResults = document.getElementById("search-results");

const all = [
  ...demo.movies.map(x => ({
    title:x[0], type:"Movie", url:"movies.html"
  })),

  ...demo.series.map(x => ({
    title:x[0], type:"Series", url:"series.html"
  })),

  ...demo.anime.map(x => ({
    title:x[0], type:"Anime", url:"anime.html"
  })),

  ...demo.kdrama.map(x => ({
    title:x[0], type:"K-Drama", url:"series.html"
  }))
];

const searchToggle = document.getElementById("search-toggle");
const searchClose = document.getElementById("search-close");

if (searchToggle && panel) {
  searchToggle.addEventListener("click", () => {
    panel.classList.toggle("open");

    if (panel.classList.contains("open")) {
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

    const results = all.filter(x =>
      x.title.toLowerCase().includes(q) ||
      x.type.toLowerCase().includes(q)
    );

    searchResults.innerHTML = results.length
      ? results.map(x => `
          <a class="search-result" href="${x.url}">
            ${x.title}
            <small>${x.type} ↗</small>
          </a>
        `).join("")
      : `<span class="search-result">No matches found</span>`;
  });
}

// MOBILE MENU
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

// Close search with Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && panel) {
    panel.classList.remove("open");
  }
});
