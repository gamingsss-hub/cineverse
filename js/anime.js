
document.addEventListener("DOMContentLoaded", () => {

const animeData = [
{
name:"Attack on Titan",
type:"Series",
year:2013,
rating:"9.1",
genres:["Action","Drama","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/10/47347.jpg"
},
{
name:"Demon Slayer",
type:"Series",
year:2019,
rating:"8.6",
genres:["Action","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/1286/99889.jpg"
},
{
name:"Your Name",
type:"Movie",
year:2016,
rating:"8.4",
genres:["Romance","Drama","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/5/87048.jpg"
},
{
name:"Jujutsu Kaisen",
type:"Series",
year:2020,
rating:"8.5",
genres:["Action","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/1171/109222.jpg"
},
{
name:"Spirited Away",
type:"Movie",
year:2001,
rating:"8.6",
genres:["Adventure","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/6/79597.jpg"
},
{
name:"One Punch Man",
type:"Series",
year:2015,
rating:"8.7",
genres:["Action","Comedy"],
poster:"https://cdn.myanimelist.net/images/anime/12/76049.jpg"
},
{
name:"Weathering With You",
type:"Movie",
year:2019,
rating:"7.5",
genres:["Romance","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/10/101737.jpg"
},
{
name:"Haikyuu",
type:"Series",
year:2014,
rating:"8.7",
genres:["Comedy","Drama"],
poster:"https://cdn.myanimelist.net/images/anime/7/76014.jpg"
},
{
name:"Death Note",
type:"Series",
year:2006,
rating:"8.9",
genres:["Drama","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/9/9453.jpg"
},
{
name:"Suzume",
type:"Movie",
year:2022,
rating:"7.6",
genres:["Adventure","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/1598/128450.jpg"
},
{
name:"Dr. Stone",
type:"Series",
year:2019,
rating:"8.1",
genres:["Adventure","Sci-Fi"],
poster:"https://cdn.myanimelist.net/images/anime/1613/102576.jpg"
},
{
name:"Demon Slayer: Mugen Train",
type:"Movie",
year:2020,
rating:"8.5",
genres:["Action","Fantasy"],
poster:"https://cdn.myanimelist.net/images/anime/1704/106947.jpg"
}
];

const grid = document.getElementById("animeGrid");
const search = document.getElementById("search");
const genre = document.getElementById("genre");
const type = document.getElementById("type");
const sort = document.getElementById("sort");
const total = document.getElementById("total");
const empty = document.getElementById("empty");

if (!grid || !search || !genre || !type || !sort) {
    console.error("Anime HTML elements missing!");
    return;
}

function renderAnime() {

let results = animeData.filter(anime => {

const searchMatch =
anime.name.toLowerCase().includes(search.value.toLowerCase());

const genreMatch =
genre.value === "all" ||
anime.genres.includes(genre.value);

const typeMatch =
type.value === "all" ||
anime.type === type.value;

return searchMatch && genreMatch && typeMatch;

});

if (sort.value === "az") {
results.sort((a,b) => a.name.localeCompare(b.name));
}

if (sort.value === "za") {
results.sort((a,b) => b.name.localeCompare(a.name));
}

grid.innerHTML = results.map(anime => `

<article class="anime-card">

<div class="poster">

<img
src="${anime.poster}"
alt="${anime.name}"
loading="lazy"
onerror="this.onerror=null;this.src='https://placehold.co/500x750/151525/ffffff?text=Poster+Unavailable';"
>

<span class="poster-type">${anime.type}</span>

</div>

<div class="info">

<h3>${anime.name}</h3>

<p class="meta">
${anime.year} • ${anime.type}
</p>

<p class="genres">
${anime.genres.join(" • ")}
</p>

<p class="rating">
★ ${anime.rating}/10
</p>

<div class="actions">

<button class="details-btn"
data-name="${anime.name}">
Details
</button>

<button class="watch-btn">
＋ Watchlist
</button>

</div>

</div>

</article>

`).join("");

total.textContent = results.length + " Anime";

if (empty) {
empty.hidden = results.length !== 0;
}

}

grid.addEventListener("click", event => {

const details = event.target.closest(".details-btn");
const watch = event.target.closest(".watch-btn");

if (details) {

const anime = animeData.find(
a => a.name === details.dataset.name
);

alert(
"Anime: " + anime.name +
"\nYear: " + anime.year +
"\nType: " + anime.type +
"\nRating: " + anime.rating +
"\nGenres: " + anime.genres.join(", ")
);

}

if (watch) {
watch.textContent = "✓ Added";
watch.disabled = true;
}

});

[search,genre,type,sort].forEach(element => {
element.addEventListener("input",renderAnime);
element.addEventListener("change",renderAnime);
});

renderAnime();

});
