document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const pass  = document.getElementById("password").value;

    const emailError = document.getElementById("emailError");
    const passError  = document.getElementById("passwordError");

    emailError.innerHTML = "";
    passError.innerHTML  = "";

    let valid = true;

    if (!email.includes("@") || !email.includes(".")) {
        emailError.innerHTML = "Enter a valid email!";
        valid = false;
    }

    if (pass.length < 6) {
        passError.innerHTML = "Password must be 6+ characters!";
        valid = false;
    }

    if (valid) {
        window.location.href = "dashboard.html";
    }
});
