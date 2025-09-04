const APILINK = "https://api.themoviedb.org/3/movie/popular?api_key=ac7a147b0d640abf9230def832f50765&page=1";
const IMG_PATH = "https://image.tmdb.org/t/p/w500";
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?api_key=ac7a147b0d640abf9230def832f50765&query=";

const main = document.getElementById('section');
const form = document.getElementById('form');
const search = document.getElementById('query');

returnMovies(APILINK);

function returnMovies(url) {
    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
            return res.json();
        })
        .then(function(data) {
            main.innerHTML = ''; // Clear previous movies
            if (!data.results || data.results.length === 0) {
                main.innerHTML = "<h2>No movies found</h2>";
                return;
            }
            console.log("hi");
            console.log(data.results.poster_path);
            data.results.forEach(element => {
                const div_card = document.createElement('div');
                div_card.setAttribute('class', 'card');

                const div_rows = document.createElement('div');
                div_rows.setAttribute('class', 'rows');

                const div_cols = document.createElement('div');
                div_cols.setAttribute('class', 'columns');

                const image = document.createElement('img');
                image.setAttribute('class', 'thumbnail');
                image.setAttribute('id', "image");
                image.src = element.poster_path ? IMG_PATH + element.poster_path : 'placeholder.jpg';
                image.alt = element.title;

                const title = document.createElement('h3');
                title.setAttribute('id', "title");
                title.innerHTML = `${element.title}`;

                const center = document.createElement('center');
                center.appendChild(image);

                div_card.appendChild(center);
                div_card.appendChild(title);
                div_cols.appendChild(div_card);
                div_rows.appendChild(div_cols);  // Corrected line
                main.appendChild(div_rows);
            });
        })
        .catch(error => {
            console.error("Fetch error:", error);
            main.innerHTML = "<h2>Failed to load movies. Please try again.</h2>";
        });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    main.innerHTML = '';
    const searchTerm = search.value;
    if (searchTerm) {
        returnMovies(SEARCHAPI + encodeURIComponent(searchTerm));
        search.value = '';
    }
});
