const movies = [
 {title:"The Dark Knight",year:2008,genre:"Action",poster:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"},
 {title:"Inception",year:2010,genre:"Sci-Fi",poster:"https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"},
 {title:"Interstellar",year:2014,genre:"Sci-Fi",poster:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6Mapr6v0.jpg"},
 {title:"Spider-Man: No Way Home",year:2021,genre:"Action",poster:"https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"},
 {title:"The Super Mario Bros. Movie",year:2023,genre:"Animation",poster:"https://image.tmdb.org/t/p/w500/1n7Z0v9m5Q0r4x1x1Q1x1x1x1x1.jpg"},
 {title:"Joker",year:2019,genre:"Drama",poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"},
 {title:"Knives Out",year:2019,genre:"Thriller",poster:"https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg"},
 {title:"Free Guy",year:2021,genre:"Comedy",poster:"https://image.tmdb.org/t/p/w500/xmbU4NTUqPpJ9x8p4x6x1x1x1x1.jpg"},
 {title:"Dune",year:2021,genre:"Sci-Fi",poster:"https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"},
 {title:"Top Gun: Maverick",year:2022,genre:"Action",poster:"https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17l9.jpg"},
 {title:"The Grand Budapest Hotel",year:2014,genre:"Comedy",poster:"https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg"},
 {title:"A Quiet Place",year:2018,genre:"Thriller",poster:"https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg"},
 {title:"Coco",year:2017,genre:"Animation",poster:"https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpg 螺.jpg".replace("螺","")},
 {title:"The Pursuit of Happyness",year:2006,genre:"Drama",poster:"https://image.tmdb.org/t/p/w500/lBYOKAM CX0td5F0aV4h3bK0.jpg".replaceAll(" ","")},
 {title:"Mad Max: Fury Road",year:2015,genre:"Action",poster:"https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVk4xY0y8a8.jpg"}
];
const grid=document.getElementById("movieGrid"), search=document.getElementById("movieSearch"), sort=document.getElementById("movieSort"), count=document.getElementById("resultCount"), empty=document.getElementById("emptyState");
let activeGenre="All";
function render(){
 const term=search.value.trim().toLowerCase();
 let list=movies.filter(m=>(activeGenre==="All"||m.genre===activeGenre)&&m.title.toLowerCase().includes(term));
 if(sort.value==="az")list.sort((a,b)=>a.title.localeCompare(b.title));
 if(sort.value==="za")list.sort((a,b)=>b.title.localeCompare(a.title));
 if(sort.value==="newest")list.sort((a,b)=>b.year-a.year);
 if(sort.value==="oldest")list.sort((a,b)=>a.year-b.year);
 grid.innerHTML=list.map(m=>`<article class="movie-card"><div class="poster"><img src="${m.poster}" alt="${m.title} poster" loading="lazy" onerror="this.style.display='none'"><span class="genre-tag">${m.genre.toUpperCase()}</span></div><div class="movie-info"><h3>${m.title}</h3><div class="movie-meta">${m.year} &nbsp; • &nbsp; ${m.genre}</div></div></article>`).join("");
 count.textContent=`Showing ${list.length} of ${movies.length} titles`;
 empty.hidden=list.length!==0;grid.hidden=list.length===0;
}
document.getElementById("genreFilters").addEventListener("click",e=>{const b=e.target.closest("button[data-genre]");if(!b)return;activeGenre=b.dataset.genre;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x===b));render()});
search.addEventListener("input",render);sort.addEventListener("change",render);
document.getElementById("resetFilters").addEventListener("click",()=>{search.value="";sort.value="featured";activeGenre="All";document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x.dataset.genre==="All"));render()});
render();
