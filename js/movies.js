
const grid = document.getElementById("movieGrid");
const search = document.getElementById("movieSearch");
const sort = document.getElementById("movieSort");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");
const filters = document.getElementById("genreFilters");

let movies = [];
let activeGenre = "All";

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getYear(movie) {
  return Number.parseInt(movie.year, 10) || 0;
}

function getGenres(movie) {
  return String(movie.genre || "")
    .split(",")
    .map(g => g.trim().toLowerCase())
    .filter(Boolean);
}

function render() {
  const term = search.value.trim().toLowerCase();

  let list = movies.filter(movie => {
    const matchesTitle = String(movie.title || "")
      .toLowerCase().includes(term);

    const matchesGenre =
      activeGenre === "All" ||
      getGenres(movie).some(g => g === activeGenre.toLowerCase());

    return matchesTitle && matchesGenre;
  });

  if (sort.value === "az") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort.value === "za") {
    list.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sort.value === "newest") {
    list.sort((a, b) => getYear(b) - getYear(a));
  } else if (sort.value === "oldest") {
    list.sort((a, b) => getYear(a) - getYear(b));
  }


grid.innerHTML = list.map(movie => {
  const title = safe(movie.title);
  const genre = safe(movie.genre || "Movie");
  const year = safe(movie.year || "N/A");
  const rating = safe(movie.rating || "N/A");
  const poster = safe(movie.poster || "");
  const id = encodeURIComponent(movie.id || "");

  return `
    <a class="movie-card" href="movie.html?id=${id}">
      <div class="poster">
        <img
          src="${poster}"
          alt="${title} poster"
          loading="lazy"
          onerror="this.style.display='none'"
        >
        <span class="genre-tag">${genre.toUpperCase()}</span>
        <span class="rating-tag">★ ${rating}</span>
      </div>

      <div class="movie-info">
        <h3>${title}</h3>
        <div class="movie-meta">
          ${year} &nbsp; • &nbsp; ${genre}
        </div>
        <span class="details-link">View Details →</span>
      </div>
    </a>
  `;
}).join("");


  count.textContent = `Showing ${list.length} of ${movies.length} titles`;

  empty.hidden = list.length !== 0;
  grid.hidden = list.length === 0;
}

filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-genre]");
  if (!button) return;

  activeGenre = button.dataset.genre;

  filters.querySelectorAll(".chip").forEach(chip => {
    chip.classList.toggle("selected", chip === button);
  });

  render();
});

search.addEventListener("input", render);
sort.addEventListener("change", render);

document.getElementById("resetFilters").addEventListener("click", () => {
  search.value = "";
  sort.value = "featured";
  activeGenre = "All";

  filters.querySelectorAll(".chip").forEach(chip => {
    chip.classList.toggle("selected", chip.dataset.genre === "All");
  });

  render();
});

async function loadMovies() {
  grid.innerHTML = "<p>Loading movies...</p>";

  try {
    const response = await fetch("./js/content.json", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("Could not load movie catalogue");
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid content.json format");
    }

    movies = data.filter(movie =>
      String(movie.category || "").toLowerCase() === "movie"
    );

    render();

  } catch (error) {
    console.error("CineVerse:", error);
    grid.hidden = false;
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Movies could not be loaded</h3>
        <p>Please check js/content.json and try again.</p>
      </div>
    `;
    count.textContent = "Catalogue loading error";
    empty.hidden = true;
  }
}

loadMovies();
