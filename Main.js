
document.getElementById("name").textContent = "Name: Xiomara Sanchez";
document.getElementById("major").textContent = "Major: Advertising Arts";
document.getElementById("email").textContent = "UAT Email: xsanchez@uat.edu";
document.getElementById("graduation").textContent = "Expected Graduation: May 2028";




// Create an array to store all of the movie titles
let movies = [];

// This is the array that stores all of the movie titles that the user enters.
//  It starts out empty because there are no movies in the list yet.
function addMovie() {
 // Get the movie title from the HTML input box
    let movie = document.getElementById("movieInput").value;
// The ID movieInput.I saved that information inside a variable called movie.
// After that, I used an if statement to check if the input box is empty or not. If the user typed a movie title, the program uses movies.push(movie) to add that movie title into the array. 
// If nothing was typed, an alert pops up asking the user to enter a movie title. 
    if (movie != "") {
        movies.push(movie);
        document.getElementById("movieInput").value = "";
    }
    else {
        alert("Please enter a movie title.");
    }

}

// Display the list
function displayMovies() {
    // Start with an empty string that will hold the movie list
    let output = "";
  movies.sort(); // Sort the movies in alphabetical order
    // Start counting at 0 because arrays always begin at 0
    // Keep going until every movie in the array has been displayed
    // Put every movie on its own line
    for (let i = 0; i < movies.length; i++) {
        output += "<p>" + movies[i] + "</p>";
    }

    document.getElementById("movieList").innerHTML = output;

    // Change the color of each movie title
    let movieTitles = document.querySelectorAll("#movieList p");

    for (let i = 0; i < movieTitles.length; i++) {
        movieTitles[i].style.color = "green";
    }

}

// Reset the list
function resetMovies() {

    movies = [];
    document.getElementById("movieInput").value = "";
    document.getElementById("movieList").innerHTML = "";

} 
