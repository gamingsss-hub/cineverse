
const params = new URLSearchParams(window.location.search);

const title = params.get("title") || "Unknown Title";
const type = params.get("type") || "Movie";

const imageBase = "https://image.tmdb.org/t/p/w500";

const library = {
  "Inception": {
    year:"2010",
    rating:"8.8",
    genre:"Sci-Fi / Thriller",
    poster:"/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    overview:"A skilled thief enters people's dreams to steal secrets and faces an extraordinary mission."
  },
  "Interstellar": {
    year:"2014",
    rating:"8.7",
    genre:"Sci-Fi / Drama",
    poster:"/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    overview:"A team of explorers travels beyond this galaxy to find a future for humanity."
  },
  "Dune: Part Two": {
    year:"2024",
    rating:"8.5",
    genre:"Adventure / Sci-Fi",
    poster:"/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    overview:"Paul Atreides joins the Fremen while facing the destiny of Arrakis."
  },
  "The Batman": {
    year:"2022",
    rating:"7.8",
    genre:"Crime / Drama",
    poster:"/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    overview:"Batman investigates corruption and a mysterious criminal in Gotham City."
  },
  "Top Gun: Maverick": {
    year:"2022",
    rating:"8.2",
    genre:"Action / Drama",
    poster:"/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    overview:"Maverick returns to train a new generation of fighter pilots."
  },
  "Oppenheimer": {
    year:"2023",
    rating:"8.1",
    genre:"Biography / Drama",
    poster:"/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    overview:"The story of physicist J. Robert Oppenheimer and his role in the development of the atomic bomb."
  },
  "Your Name": {
    year:"2016",
    rating:"8.4",
    genre:"Romance / Fantasy",
    poster:"/q719jXXEzOoYaps6gutv9LhZBOQ.jpg",
    overview:"Two teenagers mysteriously begin switching bodies and discover an extraordinary connection."
  },
  "Spirited Away": {
    year:"2001",
    rating:"8.5",
    genre:"Fantasy / Adventure",
    poster:"/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    overview:"A young girl enters a magical world filled with mysterious spirits."
  },
  "Squid Game": {
    year:"2021",
    rating:"8.0",
    genre:"Thriller / Drama",
    poster:"/1QdXdRYfktUSONkl1oD5gc6Be0s.jpg",
    overview:"People facing financial difficulties enter a mysterious competition with enormous stakes."
  }
};

const item = library[title];

const poster = document.getElementById("detail-poster");
const heading = document.getElementById("detail-title");
const year = document.getElementById("detail-year");
const rating = document.getElementById("detail-rating");
const genre = document.getElementById("detail-genre");
const overview = document.getElementById("detail-overview");
const typeElement = document.getElementById("detail-type");

if (item) {

  document.title = title + " | CineVerse";

  heading.textContent = title;
  year.textContent = item.year;
  rating.textContent = "★ " + item.rating;
  genre.textContent = item.genre;
  overview.textContent = item.overview;
  typeElement.textContent = type;

  poster.src = imageBase + item.poster;

} else {

  heading.textContent = title;
  year.textContent = "Details unavailable";
  rating.textContent = "★ Not available";
  genre.textContent = type;
  overview.textContent = "More information about this title will be added soon.";

  poster.src = "https://placehold.co/500x750/151525/ffffff?text=CineVerse";
}

// WATCHLIST
const listBtn = document.getElementById("list-btn");

if (listBtn) {

  const watchlist = JSON.parse(
    localStorage.getItem("cineverse-watchlist") || "[]"
  );

  function updateButton() {
    listBtn.textContent = watchlist.includes(title)
      ? "✓ Added to My List"
      : "＋ My List";
  }

  updateButton();

  listBtn.addEventListener("click", () => {

    const index = watchlist.indexOf(title);

    if (index === -1) {
      watchlist.push(title);
    } else {
      watchlist.splice(index, 1);
    }

    localStorage.setItem(
      "cineverse-watchlist",
      JSON.stringify(watchlist)
    );

    updateButton();

  });
}

// TRAILER BUTTON
document.getElementById("watch-btn")?.addEventListener("click", () => {
  alert("Trailer link will be added soon!");
});
