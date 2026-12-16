
const moviesDataset = [
    {
        title: "Monsters University",
        sceneUrl: "https://www.youtube.com/watch?v=CGbgaHoapFM"
    },
    {
        title: "Toy Story",
        sceneUrl: "https://www.youtube.com/watch?v=v-PjgYDrg70"
    },
    {
        title: "The Emperor's New Groove",
        sceneUrl: "https://www.youtube.com/watch?v=r5tWkRmrHDA"
    },
    {
        title: "Finding Nemo",
        sceneUrl: "https://youtu.be/V8bo8GAnzpQ?si=LPYhpIcLrmgc3hhK"
    },
    {
        title: "The Lion King",
        sceneUrl: "https://www.youtube.com/watch?v=eHcZlPpNt0Q"
    }
];


let savedFavourites = JSON.parse(localStorage.getItem("favMovies")) || [];
let lastFoundMovie = null;

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const favCheckbox = document.getElementById("favCheckbox");
const statusMessage = document.getElementById("statusMessage");
const favouritesList = document.getElementById("favouritesList");


function renderFavourites() {
    if (savedFavourites.length === 0) {
        favouritesList.innerHTML = `<span class="text-white-50 small">No favourite movies yet.</span>`;
        return;
    }

    favouritesList.innerHTML = "";
    savedFavourites.forEach(function(title) {
        favouritesList.innerHTML += `<span class="fav-badge">❤️ ${title}</span>`;
    });
}


searchForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
        statusMessage.innerHTML = `<span class="text-warning">Please type a movie name first.</span>`;
        favCheckbox.checked = false;
        return;
    }

    
    const foundMovie = moviesDataset.find(movie =>
        movie.title.toLowerCase().includes(query)
    );

    if (foundMovie) {
        lastFoundMovie = foundMovie;

        
        favCheckbox.checked = true;
        if (!savedFavourites.includes(foundMovie.title)) {
            savedFavourites.push(foundMovie.title);
            localStorage.setItem("favMovies", JSON.stringify(savedFavourites));
            renderFavourites();
        }

        
        statusMessage.innerHTML = `
            <span style="color: #80ffdb;">
                ✅ Found "${foundMovie.title}"! Added to favourites & opening YouTube scene...
            </span>
        `;

        
        window.open(foundMovie.sceneUrl, "_blank");
    } else {
        lastFoundMovie = null;
        favCheckbox.checked = false;
        statusMessage.innerHTML = `
            <span style="color: #ffccd5;">
                ❌ Sorry, "${searchInput.value}" is not found in our dataset!
            </span>
        `;
    }
});


favCheckbox.addEventListener("change", function() {
    if (!lastFoundMovie) return;

    if (this.checked) {
        if (!savedFavourites.includes(lastFoundMovie.title)) {
            savedFavourites.push(lastFoundMovie.title);
        }
    } else {
        savedFavourites = savedFavourites.filter(title => title !== lastFoundMovie.title);
    }

    localStorage.setItem("favMovies", JSON.stringify(savedFavourites));
    renderFavourites();
});


renderFavourites();