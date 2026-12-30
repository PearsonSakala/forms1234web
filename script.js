// Search functionality
const search = document.getElementById('search');
const booksContainer = document.getElementById('books');
const heading = document.querySelector('h2');
let noResultsMsg = document.getElementById('noResults');

 //  Create the message element if it doesn't exist 
if (!noResultsMsg) {
    noResultsMsg = document.createElement('p');
    noResultsMsg.id = 'noResults';
    noResultsMsg.textContent = 'No matching books  found.';
    noResultsMsg.style.display = 'none'; // Hide it initially
    noResultsMsg.style.textAlign = 'center';
    noResultsMsg.style.margin = '20px';

    // Insert it right after the "Available Books" heading 
    document.querySelector('h2').insertAdjacentElement('afterend', noResultsMsg);
}

search.addEventListener('input', function() {
    const text = search.value.toLowerCase();
    let visibleCount = 0;

    document.querySelectorAll("article").forEach(function (article) {
        const title = article.querySelector("h3").textContent.toLowerCase();
        const matches = title.includes(text);
        article.style.display = matches ? "block" : "none";
        if (matches) visibleCount++;
    });

    // Show or hide the message
     if (visibleCount === 0) {
        heading.style.display = "none";
        noResultsMsg.style.display = "block";
    } else {
        heading.style.display = "block";
        noResultsMsg.style.display = "none";
    }
});

// Filter buttons functionality
document.querySelectorAll("#filter button").forEach(function (button){
    button.addEventListener("click", function(){
        search.value = button.dataset.filter;
        search.dispatchEvent(new Event("input"));
    });
});

// Theme toggle functionality (SINGLE listener with localStorage)
const themeButton = document.getElementById("themeButton");

// Load saved theme on page load
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "Light mode";
}

// Toggle and save on click
themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    this.textContent = isDark ? "Light mode" : "Dark mode";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Closes the menu
document.querySelectorAll('#menu a').forEach(link => link.onclick = () => document.getElementById("menu").open = false);