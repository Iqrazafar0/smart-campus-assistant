document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('error-message');

    // Email Regex Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        errorMsg.innerText = "Please enter a valid campus email.";
        errorMsg.style.display = "block";
        return;
    }

    if (password.length < 8) {
        errorMsg.innerText = "Password must be at least 8 characters.";
        errorMsg.style.display = "block";
        return;
    }

    errorMsg.style.display = "none";
    alert("Validation Success! Sending to Backend...");
});