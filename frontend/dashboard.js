
const token = localStorage.getItem("token");

const myItemsContainer = document.getElementById("myItemsContainer");
const myClaimsContainer = document.getElementById("myClaimsContainer");

if (!token) {
    window.location.href = "login.html";
}

async function fetchMyItems() {
    try {
        const response = await fetch("https://campus-lost-and-found-1-k6dt.onrender.com/api/items/my-items", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            myItemsContainer.textContent = data.message || "Unable to load items.";
            return;
        }

        const items = data.items || data;

        displayItems(items);

    } catch (error) {
        myItemsContainer.textContent = "Unable to connect to the server.";
    }
}

function displayItems(items) {
    myItemsContainer.innerHTML = "";

    if (!Array.isArray(items) || items.length === 0) {
        myItemsContainer.textContent = "You have not reported any items yet.";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        card.innerHTML = `
            <h3>${item.itemName}</h3>
            <p>${item.description}</p>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Location:</strong> ${item.location}</p>
            <span>${item.type.toUpperCase()}</span>
            <span>${item.status.toUpperCase()}</span>
        `;

        myItemsContainer.appendChild(card);
    });
}

async function fetchMyClaims() {
    try {
        const response = await fetch("https://campus-lost-and-found-1-k6dt.onrender.com/api/claims/my-claims", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            myClaimsContainer.textContent = data.message || "Unable to load claims.";
            return;
        }

        const claims = data.claims || data;

        displayClaims(claims);

    } catch (error) {
        myClaimsContainer.textContent = "Unable to connect to the server.";
    }
}

function displayClaims(claims) {
    myClaimsContainer.innerHTML = "";

    if (!Array.isArray(claims) || claims.length === 0) {
        myClaimsContainer.textContent = "You have not submitted any claims yet.";
        return;
    }

    claims.forEach(claim => {
        const card = document.createElement("div");
        card.className = "item-card";

        const itemName = claim.item ? claim.item.itemName : "Item details unavailable";

        card.innerHTML = `
            <h3>${itemName}</h3>
            <p><strong>Message:</strong> ${claim.message}</p>
            <p><strong>Claim Status:</strong> ${claim.status.toUpperCase()}</p>
        `;

        myClaimsContainer.appendChild(card);
    });
}

if (token) {
    fetchMyItems();
    fetchMyClaims();
}
