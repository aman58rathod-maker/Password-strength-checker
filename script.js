
const password = document.getElementById("password");
const toggle = document.getElementById("toggle");
const bar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const suggestions = document.getElementById("suggestions");

const checks = {
    length: value => value.length >= 12,
    upper: value => /[A-Z]/.test(value),
    lower: value => /[a-z]/.test(value),
    number: value => /[0-9]/.test(value),
    special: value => /[^A-Za-z0-9]/.test(value)
};

password.addEventListener("input", checkPassword);

toggle.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "Hide";
    } else {
        password.type = "password";
        toggle.textContent = "Show";
    }
});

function checkPassword() {
    const value = password.value;

    let score = 0;
    let tips = [];

    for (const key in checks) {
        const passed = checks[key](value);

        document.getElementById(key)
            .classList.toggle("valid", passed);

        if (passed) {
            score++;
        } else {
            const messages = {
                length: "Use at least 12 characters.",
                upper: "Add an uppercase letter.",
                lower: "Add a lowercase letter.",
                number: "Add a number.",
                special: "Add a special character."
            };

            tips.push(messages[key]);
        }
    }

    let status = "Very Weak";
    let width = "10%";

    if (score >= 2) {
        status = "Weak";
        width = "25%";
    }

    if (score >= 3) {
        status = "Medium";
        width = "50%";
    }

    if (score >= 4) {
        status = "Strong";
        width = "75%";
    }

    if (score === 5) {
        status = "Very Strong";
        width = "100%";
    }

    if (value.length === 0) {
        status = "Not checked";
        width = "0%";
        tips = ["Enter a test password."];
    }

    bar.style.width = width;
    strengthText.textContent = "Strength: " + status;

    suggestions.textContent = value.length
        ? tips.length
            ? "Suggestions: " + tips.join(" ")
            : "All basic requirements are satisfied. Avoid reused or predictable passwords."
        : tips[0];
}

