
document.addEventListener("DOMContentLoaded", function () {

const animeData = [
["Attack on Titan","Series",2013,"9.1",["Action","Fantasy"],"巨人","#66445b","#18243a"],
["Demon Slayer","Series",2019,"8.6",["Action","Fantasy"],"鬼滅","#b34d43","#30223b"],
["Your Name","Movie",2016,"8.4",["Romance","Fantasy"],"君の名","#527fae","#bd779e"],
["Jujutsu Kaisen","Series",2020,"8.5",["Action","Fantasy"],"呪術","#493a80","#16172c"],
["Spirited Away","Movie",2001,"8.6",["Adventure","Fantasy"],"千と千","#408a78","#1d3442"],
["One Punch Man","Series",2015,"8.7",["Action","Comedy"],"一撃","#d28a52","#49334c"],
["Weathering With You","Movie",2019,"7.5",["Romance","Fantasy"],"天気","#528bb9","#47527d"],
["Haikyuu","Series",2014,"8.7",["Comedy","Adventure"],"排球","#d77b35","#2e4263"],
["Death Note","Series",2006,"8.9",["Fantasy","Drama"],"DEATH","#46404c","#10131e"],
["Suzume","Movie",2022,"7.6",["Adventure","Fantasy"],"すずめ","#5683a6","#b17c9c"],
["Dr. Stone","Series",2019,"8.1",["Adventure","Sci-Fi"],"STONE","#5e9b8b","#344c63"],
["Akira","Movie",1988,"8.0",["Action","Sci-Fi"],"アキラ","#bd554a","#25243d"]
];

const grid = document.getElementById("animeGrid");
const search = document.getElementById("search");
const genre = document.getElementById("genre");
const type = document.getElementById("type");
const sort = document.getElementById("sort");
const total = document.getElementById("total");
const empty = document.getElementById("empty");

if (!grid || !search || !genre || !type || !sort) {
    console.error("Anime page HTML IDs are missing.");
    return;
}

function renderAnime() {

let results = animeData.filter(a => {
return (
a[0].toLowerCase().includes(search.value.toLowerCase()) &&
(genre.value === "all" || a[4].includes(genre.value)) &&
(type.value === "all" || a[1] === type.value)
);
});

if (sort.value === "az") {
results.sort((a,b) => a[0].localeCompare(b[0]));
}

if (sort.value === "za") {
results.sort((a,b) => b[0].localeCompare(a[0]));
}

grid.innerHTML = results.map(a => `
<article class="anime-card">

<div class="poster" style="--c1:${a[6]};--c2:${a[7]}">
<div class="poster-symbol">${a[5]}</div>
<span>${a[1]}</span>
</div>

<div class="info">
<h3>${a[0]}</h3>
<p class="meta">${a[2]} • ${a[1]}</p>
<p class="genres">${a[4].join(" • ")}</p>
<p class="rating">★ ${a[3]}/10</p>

<div class="actions">
<button class="details" data-title="${a[0]}">Details</button>
<button class="watchlist">＋ Watchlist</button>
</div>
</div>

</article>
`).join("");

total.textContent = results.length + " Anime";
if (empty) empty.hidden = results.length > 0;
}

grid.addEventListener("click", function(e) {
const details = e.target.closest(".details");
const watch = e.target.closest(".watchlist");

if (details) {
const a = animeData.find(x => x[0] === details.dataset.title);
alert("Anime: " + a[0] + "\nType: " + a[1] + "\nYear: " + a[2] + "\nRating: " + a[3]);
}

if (watch) {
watch.textContent = "✓ Added";
watch.disabled = true;
}
});

[search, genre, type, sort].forEach(el => {
el.addEventListener("input", renderAnime);
el.addEventListener("change", renderAnime);
});

renderAnime();

});
