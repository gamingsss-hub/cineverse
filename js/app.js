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
  ]
};
const imageBase="https://image.tmdb.org/t/p/w500";
function renderRow(id,items){
  const el=document.getElementById(id);
  el.innerHTML=items.map(([title,meta,poster,rating])=>`
    <article class="poster-card" tabindex="0" aria-label="${title}">
      <div class="poster-art"><img loading="lazy" src="${imageBase+poster}" alt="${title} poster" onerror="this.style.display='none'"><span class="poster-rating">★ ${rating}</span><span class="poster-play">▶</span></div>
      <h3>${title}</h3><div class="card-meta">${meta}</div>
    </article>`).join("");
}
renderRow("movie-row",demo.movies);
renderRow("series-row",demo.series);
renderRow("anime-row",demo.anime);

const panel=document.getElementById("search-panel");
const searchInput=document.getElementById("site-search");
const all=[...demo.movies.map(x=>({title:x[0],type:"Movie"})),...demo.series.map(x=>({title:x[0],type:"Series"})),...demo.anime.map(x=>({title:x[0],type:"Anime"}))];
document.getElementById("search-toggle").addEventListener("click",()=>{panel.classList.toggle("open");if(panel.classList.contains("open"))searchInput.focus()});
document.getElementById("search-close").addEventListener("click",()=>panel.classList.remove("open"));
searchInput.addEventListener("input",()=>{
  const q=searchInput.value.trim().toLowerCase();
  const results=all.filter(x=>x.title.toLowerCase().includes(q));
  document.getElementById("search-results").innerHTML=q?results.map(x=>`<span class="search-result">${x.title}<small>${x.type}</small></span>`).join("")||'<span class="search-result">No matches in demo library</span>':"";
});
document.getElementById("menu-toggle").addEventListener("click",()=>document.getElementById("main-nav").classList.toggle("open"));
