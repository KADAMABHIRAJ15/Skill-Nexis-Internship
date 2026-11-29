
const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {

    // Prevent default form submission
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");

    // Name validation
    if (name === "") {
        message.textContent = "Please enter your name.";
        message.style.color = "red";
        return;
    }

    // Email validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email.";
        message.style.color = "red";
        return;
    }

    // Password validation
    if (password.length < 8) {
        message.textContent =
            "Password must contain at least 8 characters.";
        message.style.color = "red";
        return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        message.style.color = "red";
        return;
    }

    // Success message
    message.textContent = "Registration successful!";
    message.style.color = "green";

    form.reset();

});
