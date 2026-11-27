
const reportForm = document.getElementById("reportForm");
const message = document.getElementById("message");

reportForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
        message.textContent = "Please login before reporting an item.";
        return;
    }

    const itemData = {
        itemName: document.getElementById("itemName").value,
        description: document.getElementById("description").value,
        category: document.getElementById("category").value,
        type: document.getElementById("type").value,
        location: document.getElementById("location").value,
        date: document.getElementById("date").value
    };

    try {
        const response = await fetch("http://localhost:5000/api/items", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(itemData)
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Item reported successfully!";
            reportForm.reset();
        } else {
            message.textContent = data.message || "Unable to report item.";
        }

    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        console.log(error);
    }
});
