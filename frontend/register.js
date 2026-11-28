
const API_URL = "https://campus-lost-and-found-1-k6dt.onrender.com/api/users/register";

const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Registration successful! You can now login.";
            registerForm.reset();
        } else {
            message.textContent = data.message || "Registration failed.";
        }

    } catch (error) {
        message.textContent = "Unable to connect to the server.";
        console.log(error);
    }
});
