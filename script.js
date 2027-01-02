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

// Search input event listener
search.addEventListener('input', function() {
    const text = search.value.toLowerCase();
    noResultsMsg.textContent = "No matching books found.";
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
        document.querySelectorAll("#filter button").forEach(b => b.classList.remove("active"));
        button.classList.add("active");
        search.value = button.dataset.filter;
        search.dispatchEvent(new Event("input"));
    });
});

// Theme toggle functionality (SINGLE listener with localStorage)
const themeButton = document.getElementById("themeButton");

// Load saved theme on page load
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "☀️";
}

// Toggle and save on click
themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    this.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Share modal functionality
document.addEventListener("DOMContentLoaded", () => {
    const shareBtn = document.getElementById("shareBtn");
    const shareModal = document.getElementById("shareModal");
    const shareClose = document.getElementById("shareClose");
    const shareWhatsApp = document.getElementById("shareWhatsApp");
    const shareFacebook = document.getElementById("shareFacebook");
    const shareCopy = document.getElementById("shareCopy");
    const menu = document.getElementById("menu");

    const pageUrl = encodeURIComponent(window.location.href);
    const pageTitle = encodeURIComponent(document.title);

    // Open share modal
    shareBtn.addEventListener("click", () => {
        shareWhatsApp.href = `https://wa.me/?text=${pageTitle}%20${pageUrl}`;
        shareFacebook.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
        shareModal.classList.add("active");
        shareModal.setAttribute("aria-hidden", "false");
        menu.removeAttribute("open"); // close dropdown
    });

    // Close share modal
    shareClose.addEventListener("click", () => {
        shareModal.classList.remove("active");
        shareModal.setAttribute("aria-hidden", "true");
    });

    // Close modal when clicking outside
    shareModal.addEventListener("click", (e) => {
        if (e.target === shareModal) {
            shareModal.classList.remove("active");
            shareModal.setAttribute("aria-hidden", "true");
        }
    });

    // Copy link
    shareCopy.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            shareCopy.textContent = "Copied!";
            setTimeout(() => (shareCopy.textContent = "Copy Link"), 1500);
        } catch {
            alert("Could not copy link.");
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll("#menu a").forEach(link => {
        link.addEventListener("click", () => menu.removeAttribute("open"));
    });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) {
        menu.removeAttribute("open");
    }
});

// Favourites functionality
const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
document.querySelectorAll("article").forEach(function (article) {
    const id = article.querySelector("h3").textContent;
    const heart = document.createElement("button");
    heart.textContent = favorites.includes(id) ? "❤️ Saved" : "🤍 Save";
    article.appendChild(heart);
    heart.onclick = function () {
        const position = favorites.indexOf(id);
        position === -1 ? favorites.push(id) : favorites.splice(position, 1);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        heart.textContent = favorites.includes(id) ? "❤️ Saved" : "🤍 Save";
    };
});

// Saved books link functionality
document.getElementById("savedLink").addEventListener("click", function () {
    document.querySelectorAll("article").forEach(function (article) {
        article.style.display = favorites.includes(article.querySelector("h3").textContent) ? "" : "none";
    });
    noResultsMsg.textContent = "No saved books yet.";
    noResultsMsg.style.display = favorites.length === 0 ? "block" : "none";
    heading.style.display = "";
});