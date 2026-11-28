
const claimsContainer = document.getElementById("claimsContainer");

const token = localStorage.getItem("token");

async function fetchClaims() {
    if (!token) {
        claimsContainer.textContent = "Please login as an admin to view claims.";
        return;
    }

    try {
        const response = await fetch("https://campus-lost-and-found-1-k6dt.onrender.com/api/claims", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            claimsContainer.textContent = data.message || "Unable to load claims.";
            return;
        }

        const claims = data.claims || data;

        displayClaims(claims);

    } catch (error) {
        claimsContainer.textContent = "Unable to connect to the server.";
        console.log(error);
    }
}

function displayClaims(claims) {
    claimsContainer.innerHTML = "";

    if (!Array.isArray(claims) || claims.length === 0) {
        claimsContainer.textContent = "No claims submitted yet.";
        return;
    }

    claims.forEach(claim => {
        const card = document.createElement("div");
        card.className = "item-card";

        const itemName = claim.item
            ? claim.item.itemName
            : "Item details unavailable";

        const studentName = claim.claimedBy
            ? claim.claimedBy.name
            : "Student";

        const heading = document.createElement("h3");
        heading.textContent = itemName;

        const student = document.createElement("p");
        student.textContent = "Claimed by: " + studentName;

        const message = document.createElement("p");
        message.textContent = "Message: " + claim.message;

        const status = document.createElement("p");
        status.textContent = "Status: " + claim.status.toUpperCase();

        card.appendChild(heading);
        card.appendChild(student);
        card.appendChild(message);
        card.appendChild(status);

        if (claim.status === "pending") {
            const approveButton = document.createElement("button");
            approveButton.textContent = "Approve";

            approveButton.addEventListener("click", function () {
                reviewClaim(claim._id, "approved");
            });

            const rejectButton = document.createElement("button");
            rejectButton.textContent = "Reject";

            rejectButton.addEventListener("click", function () {
                reviewClaim(claim._id, "rejected");
            });

            card.appendChild(approveButton);
            card.appendChild(rejectButton);
        }

        claimsContainer.appendChild(card);
    });
}

async function reviewClaim(claimId, status) {
    try {
        const response = await fetch(
            `https://campus-lost-and-found-1-k6dt.onrender.com/api/claims/${claimId}/review`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    status: status
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            alert(data.message);
            fetchClaims();
        } else {
            alert(data.message || "Unable to review claim.");
        }

    } catch (error) {
        alert("Unable to connect to the server.");
        console.log(error);
    }
}

fetchClaims();
