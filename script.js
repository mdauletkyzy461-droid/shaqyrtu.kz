const disc = document.getElementById("disc");
const music = document.getElementById("music");

disc.onclick = function () {
    if (music.paused) {
        music.play();
        disc.classList.add("playing");
    } else {
        music.pause();
        disc.classList.remove("playing");
    }
};