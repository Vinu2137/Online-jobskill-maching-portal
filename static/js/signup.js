document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("message").style.color = "green";
    document.getElementById("message").textContent = "Signup successful!";
});
