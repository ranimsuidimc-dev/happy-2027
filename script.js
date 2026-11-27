
// SNOW ANIMATION

const snow = document.getElementById("snow");

function createSnow() {
    for (let i = 0; i < 80; i++) {
        const flake = document.createElement("div");

        flake.className = "snowflake";
        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "vw";
        flake.style.fontSize = (Math.random() * 14 + 8) + "px";
        flake.style.animationDuration = (Math.random() * 6 + 5) + "s";
        flake.style.animationDelay = Math.random() * 5 + "s";

        snow.appendChild(flake);
    }
}

createSnow();


// AUTOMATIC MUSIC

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0.5;

async function startMusic() {
    try {
        await music.play();
        musicBtn.textContent = "♫ Music On / Off";
    } catch (error) {
        musicBtn.textContent = "♫ Click to Play Music";
    }
}

// Try autoplay immediately
window.addEventListener("load", startMusic);

// If browser blocks autoplay, start on first interaction
function firstInteraction() {
    startMusic();

    document.removeEventListener("click", firstInteraction);
    document.removeEventListener("keydown", firstInteraction);
    document.removeEventListener("touchstart", firstInteraction);
}

document.addEventListener("click", firstInteraction);
document.addEventListener("keydown", firstInteraction);
document.addEventListener("touchstart", firstInteraction);


// MUSIC ON / OFF

musicBtn.addEventListener("click", async (event) => {
    event.stopPropagation();

    if (music.paused) {
        await startMusic();
    } else {
        music.pause();
        musicBtn.textContent = "♫ Music Off";
    }
});


// FIREWORKS

const fireworks = document.getElementById("fireworks");

function launchFireworks() {
    const symbols = ["✨", "🎆", "💥", "⭐", "🎇"];

    for (let i = 0; i < 35; i++) {
        const fire = document.createElement("div");

        fire.className = "firework";
        fire.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        fire.style.left = Math.random() * 100 + "vw";
        fire.style.top = Math.random() * 65 + "vh";
        fire.style.animationDelay = Math.random() * 1.5 + "s";

        fireworks.appendChild(fire);

        setTimeout(() => fire.remove(), 3500);
    }
}

// First fireworks after tree animation
setTimeout(launchFireworks, 5000);

// Repeat fireworks
setInterval(launchFireworks, 8000);


// CONFETTI

function createConfetti() {
    const symbols = ["✨", "💛", "🎊", "⭐", "❤️"];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";
        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 4000);
    }
}


// SURPRISE GIFTS

document.querySelectorAll(".present").forEach(gift => {

    gift.addEventListener("click", () => {

        const message = gift.dataset.message;

        document.getElementById("letter").textContent =
            "💌 " + message;

        gift.textContent = "🎀";

        createConfetti();

    });

});


// REPLAY ANIMATION

document.getElementById("replayBtn").addEventListener("click", () => {
    location.reload();
});
