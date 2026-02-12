document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("containerls");

    // Toggle panels
    signupbutton.onclick = () => container.classList.add("right-panel-active");
    loginbutton.onclick = () => container.classList.remove("right-panel-active");

    // Dummy users (UI demo only)
    const users = [
        { email: "dave@gmail.com", password: "022024" },
        { email: "mica@gmail.com", password: "022024" }
    ];

    // Enable buttons when fields are filled
    function toggleButton(form, button) {
        const valid = [...form.querySelectorAll("input[required]")]
            .every(input => input.value.trim() !== "");
        button.disabled = !valid;
    }

    loginForm.oninput = () => toggleButton(loginForm, loginBtn);
    signupForm.oninput = () => toggleButton(signupForm, signupBtn);

    // Login UI
    loginForm.onsubmit = e => {
        e.preventDefault();
        loginMessage.textContent = "";

        const email = loginEmail.value.trim();
        const pass = loginPassword.value.trim();

        const found = users.find(u => u.email === email && u.password === pass);

        if (found) {
            loginMessage.className = "message success";
            loginMessage.textContent = "Login successful! Redirecting...";
            setTimeout(() => location.href = "MainPage.html", 1000);
        } else {
            loginMessage.className = "message error";
            loginMessage.textContent = "Invalid email or password.";
        }
    };

    // Signup UI validation
    signupForm.onsubmit = e => {
        e.preventDefault();
        signupMessage.textContent = "";

        if (signupPassword.value !== confirmPassword.value) {
            signupMessage.className = "message error";
            signupMessage.textContent = "Passwords do not match.";
            return;
        }

        signupMessage.className = "message success";
        signupMessage.textContent = "Account created successfully!";
        signupForm.reset();
        signupBtn.disabled = true;
    };

    // Show / hide password
    document.querySelectorAll(".toggle-password").forEach(icon => {
        icon.onclick = () => {
            const input = document.getElementById(icon.dataset.target);
            input.type = input.type === "password" ? "text" : "password";
        };
    });
});
