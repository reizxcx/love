const envelope = document.getElementById("envelope");
const instruction = document.getElementById("instruction");
const resetButton = document.getElementById("reset");
const hearts = document.getElementById("hearts");

// Create floating hearts

for (let i = 0; i < 25; i++) {

    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = "♥";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration =
        (6 + Math.random() * 8) + "s";

    heart.style.animationDelay =
        Math.random() * 10 + "s";

    heart.style.fontSize =
        (12 + Math.random() * 22) + "px";

    hearts.appendChild(heart);
}

// Open envelope

function openLetter() {

    window.location.href = "letter.html";

}

// Close envelope

function closeLetter() {

    envelope.classList.remove("open");

    instruction.style.display = "block";
    resetButton.style.display = "none";
}

// Click events

envelope.addEventListener("click", openLetter);

resetButton.addEventListener("click", closeLetter);