// Search functionality
const search = document.getElementById('search');
search.addEventListener('input', function() {
    const text = search.value.toLowerCase();
    document.querySelectorAll("article").forEach(function (article){
        const title = article.querySelector("h3").textContent.toLowerCase();
        article.style.display = title.includes(text) ? "block" : "none";
    });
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