document.getElementById("word-input").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        document.getElementById("searchBtn").click();
    }
});

document.getElementById("searchBtn").addEventListener("click", function () {
    const yourKey = "ee1a9993"
    const filmName = document.getElementById("word-input").value;
    const url = `https://www.omdbapi.com/?apikey=${yourKey}&t=${filmName}`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);


            console.log(document.getElementById("movie-poster").src = data.Poster);
            if (data.Response === "True") {
                document.getElementById("movie-title").textContent = data.Title;
                document.getElementById("movie-description").textContent = data.Plot;

                const runtimeEl = document.getElementById("movie-runtime");

                if (runtimeEl && data.Runtime && data.Runtime !== "N/A") {
                    const minutes = parseInt(data.Runtime); // tar ut tallet
                    const hours = Math.floor(minutes / 60);
                    const mins = minutes % 60;

                    runtimeEl.textContent = `${hours}h ${mins}min`;
                }


                document.getElementById("movie-year").textContent = data.Year;
                document.getElementById("movie-rated").textContent = data.Rated;
                document.getElementById("movie-genre").textContent = data.Genre;
                document.getElementById("movie-director").textContent = data.Director;
                document.getElementById("movie-actors").textContent = data.Actors;
                document.getElementById("movie-poster").src = data.Poster;

            } else {
                document.getElementById("movie-title").textContent = "Movie not found";
                document.getElementById("movie-description").textContent = "";
                document.getElementById("movie-year").textContent = "";
                document.getElementById("movie-rated").textContent = "";
                document.getElementById("movie-genre").textContent = "";
                document.getElementById("movie-director").textContent = "";
                document.getElementById("movie-actors").textContent = "";
                document.getElementById("movie-poster").src = data.Poster;
            }



        })
        .catch(error => {
            console.error("Error fetching movie data:", error);
            alert("Movie not found.");
        });



});

// Recommend movies
function rcmdmovies() {
    const yourKey = "ee1a9993"
    const rndm = Math.round(Math.random() * 9999999);
    const filmId = "tt" + rndm;
    console.log(filmId);
    const url2 = `https://www.omdbapi.com/?apikey=${yourKey}&i=${filmId}`;
    fetch(url2)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            console.log("rcmdTitle1")
            console.log("rcmdImg1")
            if (data.Response == "False" || data.Poster == "N/A" || data.Plot == "N/A") {
                rcmdmovies();
            } else {
                document.getElementById("rcmdTitle1").textContent = data.Title;
                document.getElementById("rcmdImg1").src = data.Poster;
                document.getElementById("besikrivelse").innerHTML = data.Plot
            }


        })
};

rcmdmovies();