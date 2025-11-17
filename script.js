
window.addEventListener("scroll",() =>{
    if(window.scrollY > 500){
        document.querySelector(".scroll-top").style.bottom = "20px"
    }else{
        document.querySelector(".scroll-top").style.bottom = "-100px"
    }
})


document.querySelector(".scroll-top").addEventListener("click",()=>{
    window.scroll(
        {
            top: 0,
            left: 0,
            behavior: "smooth"
        }
    );
})

//Setting Toggle
document.querySelector("#setting-toggle").addEventListener("click",()=>{
    document.querySelector(".setting-box").classList.toggle("setting-box-active")
})
document.getElementById("landing").addEventListener("click",()=>{
    document.querySelector(".setting-box").classList.remove("setting-box-active")
})

let images = Array.from(document.querySelectorAll(".setting-box img"));

images.map((image) =>{
    image.addEventListener("click",() =>{
        images.forEach((img) =>{
            img.style.opacity = 1;
        })
        document.querySelector(".landing-image").src = image.src;
        image.style.opacity = "0.5";
    })
})


// Fetch Api 
const url = {
    apiKey: "api_key=7dc92be0abb045051bf66fdd913a4c96",
    baseUrl : "https://api.themoviedb.org/3/discover/movie?"
}



const imgUrl = "https://image.tmdb.org/t/p/w500/";
const popularUrl = url.baseUrl+url.apiKey+"&language=en-US&page=1&sort_by=popularity.desc";
const searchUrl = "https://api.themoviedb.org/3/search/movie?"+url.apiKey;

fetchMovieApi(popularUrl);

function fetchMovieApi(path){
    fetch(path)
    .then(res => res.json())
    .then(data => showMovie(data))
}

function showMovie(data){
    let res = data.results;
    const container = document.querySelector(".movie-container");
    container.innerHTML = "";

    if (!res || res.length === 0) {
        container.innerHTML = `<p class="no-results">No results found</p>`;
        return;
    }

    res.forEach(movie =>{
        const poster = movie.poster_path ? imgUrl + movie.poster_path : "image/6.jpg";
        const vote = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
                    <div class="img-box">
                        <img src="${poster}" alt="${movie.title || movie.original_title}">
                    </div>
                    <div class="details">
                        <h3>${movie.title || movie.original_title}</h3>
                        <span>${vote}</span>
                    </div>
                    <div class="overview">
                        <h5>Overview</h5>
                        <p>${movie.overview || "No overview available."}</p>
                        <p>
                            Publish at <strong>${movie.release_date || ""}</strong>
                        </p>
                    </div>
                `;
        container.appendChild(div);
    })
}


// Search Movie 

document.querySelector("#search").addEventListener("keypress",(e)=>{
    if(e.key === "Enter"){
        let value = e.target.value;

        if(value){
            fetchMovieApi(searchUrl+"&query="+value);
        }
        else{
            fetchMovieApi(popularUrl)
        }
    }
})


// Load 
window.addEventListener("load",()=>{
    document.querySelector(".loader").style.display = "none";
})



//dark mode
const toggleBtn = document.querySelector("#toggle-btn");
const changeIcon = document.querySelector("#toggle-icon i");

toggleBtn.addEventListener("click",modeChange);
let darkMode = localStorage.getItem("darkmode");

if(darkMode === "enabled"){
    darkModeOn();
}

function modeChange(){
    darkMode = localStorage.getItem("darkmode");
    if(darkMode === "enabled"){
        darkModeOff();
    }else{
        darkModeOn();
    }
}

function darkModeOn(){
    document.body.classList.add("dark");
    localStorage.setItem("darkmode","enabled");
    changeIcon.className = "bx bx-moon";
    document.querySelector("header").style.backgroundColor = "var(--text-color)"
    document.querySelector("header h2").style.color = "var(--bg-color)"
    document.querySelector("header ul li i").style.color = "var(--bg-color)"
    document.querySelector("header ul a i").style.color = "var(--bg-color)"
   
}
function darkModeOff(){
    document.body.classList.remove("dark");
    localStorage.setItem("darkmode",null);
    changeIcon.className = "bx bx-sun";
    document.querySelector("header").style.backgroundColor = "var(--primary-color)"
    document.querySelector("header h2").style.color = "var(--text-color)"
    document.querySelector("#popular h1").style.color = "var(--text-color)"
    document.querySelector("header ul li i").style.color = "var(--text-color)"
    document.querySelector("header ul a i").style.color = "var(--text-color)"
}