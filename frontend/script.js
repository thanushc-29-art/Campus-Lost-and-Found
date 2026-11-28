const API_URL = "https://campus-lost-and-found-1-k6dt.onrender.com/api/items";

const itemsContainer = document.getElementById("itemsContainer");
const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const categoryFilter = document.getElementById("categoryFilter");
const typeFilter = document.getElementById("typeFilter");
const dateSort = document.getElementById("dateSort");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

async function fetchItems() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        displayItems(data.items);
    } catch (error) {
        itemsContainer.innerHTML = "<p>Unable to load items. Please try again later.</p>";
        console.log(error);
    }
}

function displayItems(items) {
    itemsContainer.innerHTML = "";

    if (!items || items.length === 0) {
        itemsContainer.innerHTML = "<p>No items found.</p>";
        return;
    }

    let sortedItems = [...items];

    if (dateSort.value === "newest") {
        sortedItems.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (dateSort.value === "oldest") {
        sortedItems.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    sortedItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        card.innerHTML = `
            <h3>${item.itemName}</h3>
            <p>${item.description}</p>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Location:</strong> ${item.location}</p>
            <p><strong>Date:</strong> ${new Date(item.date).toLocaleDateString()}</p>
            <span>${item.type.toUpperCase()}</span>
            <span>${item.status.toUpperCase()}</span>
        `;

        if (item.type === "found" && item.status === "active") {
            const claimButton = document.createElement("a");

            claimButton.href = `claim.html?id=${item._id}`;
            claimButton.textContent = "Claim This Item";
            claimButton.className = "btn";

            card.appendChild(claimButton);
        }

        itemsContainer.appendChild(card);
    });
}

async function searchItems() {
    const search = searchInput.value;
    const location = locationFilter.value;
    const category = categoryFilter.value;
    const type = typeFilter.value;

    const params = new URLSearchParams();

    if (search) params.append("search", search);
    if (location) params.append("location", location);
    if (category) params.append("category", category);
    if (type) params.append("type", type);

    try {
        const response = await fetch(`${API_URL}?${params.toString()}`);
        const data = await response.json();

        displayItems(data.items);
    } catch (error) {
        itemsContainer.innerHTML = "<p>Unable to search items.</p>";
        console.log(error);
    }
}

searchBtn.addEventListener("click", searchItems);
clearBtn.addEventListener("click", function () {
    searchInput.value = "";
    locationFilter.value = "";
    categoryFilter.value = "";
    typeFilter.value = "";
    dateSort.value = "";

    fetchItems();
});

dateSort.addEventListener("change", searchItems);

fetchItems();

const navLinks = document.querySelector(".nav-links");

const loginLink = navLinks.querySelector('a[href="login.html"]');
const registerLink = navLinks.querySelector('a[href="register.html"]');

const token = localStorage.getItem("token");

if (token) {
    loginLink.style.display = "none";
    registerLink.style.display = "none";

    const logoutLink = document.createElement("a");

    logoutLink.href = "#";
    logoutLink.textContent = "Logout";

    logoutLink.addEventListener("click", function (event) {
        event.preventDefault();

        localStorage.removeItem("token");

        window.location.reload();
    });

    navLinks.appendChild(logoutLink);
}
