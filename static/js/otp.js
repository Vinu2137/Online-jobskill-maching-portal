let generatedOTP = localStorage.getItem("otp");

function moveNext(current) {
    if (current.value.length === 1) {
        const next = current.nextElementSibling;
        if (next && next.tagName === "INPUT") {
            next.focus();
        }
    }
}

function movePrev(e, current) {
    if (e.key === "Backspace" && current.value.length === 0) {
        const prev = current.previousElementSibling;
        if (prev && prev.tagName === "INPUT") {
            prev.focus();
        }
    }
}

function verifyOTP() {
    const inputs = document.querySelectorAll(".otp-inputs input");
    let enteredOTP = "";

    inputs.forEach(input => {
        enteredOTP += input.value;
    });

    if (enteredOTP === generatedOTP) {
        document.getElementById("message").style.color = "green";
        document.getElementById("message").innerText = "OTP Verified Successfully!";
        localStorage.removeItem("otp");

        setTimeout(() => {
            window.location.href = "login.html"; // redirect after success
        }, 1500);

    } else {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = "Invalid OTP!";
    }
}

function resendOTP() {
    const newOTP = Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem("otp", newOTP);
    generatedOTP = newOTP;
    console.log("New OTP (Demo):", newOTP);
    alert("New OTP sent (check console)");
}
