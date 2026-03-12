const startBtn = document.getElementById('start-btn');
const intro = document.getElementById('intro-screen');
const main = document.getElementById('main-site');
const audio = document.getElementById('bgMusic');

const message = `Dina, ma lumière, mon tout. Aujourd’hui, tu célèbres tes 19 ans, et chaque seconde de ta vie est un cadeau pour moi. Regarder ton sourire, c'est comme voir le soleil se lever. Tu es ma plus belle évidence, celle que je choisirais encore et encore. À 19 ans, tu as déjà cette grâce qui m'émerveille chaque jour. Je t'offre ce petit coin du web, gravé pour l'éternité, comme mon amour pour toi. Joyeux anniversaire, ma reine. ✨❤️`;

startBtn.addEventListener('click', () => {
    intro.style.opacity = '0';
    setTimeout(() => {
        intro.style.display = 'none';
        main.classList.remove('hidden');
        main.style.opacity = '1';
        
        // Explosion de fête
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ffb7c5', '#ffffff', '#ffd700']
        });
    }, 500);
});

function toggleMusic() {
    const btn = document.getElementById('music-control');
    if (audio.paused) {
        audio.play();
        btn.innerText = "⏸ Pause";
    } else {
        audio.pause();
        btn.innerText = "▶ Relancer la musique";
    }
}

// Machine à écrire au scroll
let i = 0;
let hasStarted = false;

window.onscroll = function() {
    let letterPos = document.getElementById('final-letter').getBoundingClientRect().top;
    let screenPos = window.innerHeight;

    if (letterPos < screenPos && !hasStarted) {
        hasStarted = true;
        typeWriter();
    }
};

function typeWriter() {
    if (i < message.length) {
        document.getElementById("typewriter").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}