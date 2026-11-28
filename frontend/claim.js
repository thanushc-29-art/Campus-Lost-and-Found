
const claimForm = document.getElementById("claimForm");
const responseMessage = document.getElementById("responseMessage");

const token = localStorage.getItem("token");

const params = new URLSearchParams(window.location.search);
const itemId = params.get("id");

if (!token) {
    responseMessage.textContent = "Please login before submitting a claim.";
    claimForm.style.display = "none";
}

if (!itemId) {
    responseMessage.textContent = "Invalid item. Please select an item from the Home page.";
    claimForm.style.display = "none";
}

claimForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const message = document.getElementById("message").value;

    try {
        const response = await fetch("https://campus-lost-and-found-1-k6dt.onrender.com/api/claims", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                itemId: itemId,
                message: message
            })
        });

        const data = await response.json();

        if (response.ok) {
            responseMessage.textContent = "Claim submitted successfully!";
            claimForm.reset();
        } else {
            responseMessage.textContent = data.message || "Unable to submit claim.";
        }

    } catch (error) {
        responseMessage.textContent = "Unable to connect to the server.";
        console.log(error);
    }
});
