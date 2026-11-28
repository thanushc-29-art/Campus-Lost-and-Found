
const API_URL = "https://campus-lost-and-found-1-k6dt.onrender.com/api/users/login";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);

            message.textContent = "Login successful! Redirecting...";

            setTimeout(() => {
                if (data.user && data.user.role === "admin") {
                    window.location.href = "admin.html";
                } else {
                    window.location.href = "index.html";
                }
            }, 1500);

        } else {
            message.textContent = data.message || "Login failed.";
        }

    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        console.log(error);
    }
});
