// 1. Data for the listening room page
const AUDIO_BASE = "https://dbshafer-media.s3.us-east-2.amazonaws.com/audio/the-ever-guest/";
const songs = [
    { title: "House of Cards", file: "house-of-cards.mp3" },
    { title: "Ivory Rose", file: "ivory-rose.mp3" },
    { title: "Whisky Surrender", file: "whisky-surrender.mp3" },
    { title: "I Wait", file: "i-wait.mp3" },
    { title: "Sunrise & Sleep", file: "sunrise-and-sleep.mp3"},
    { title: "Past Thin", file: "past-thin.mp3" },
    { title: "Daylight", file: "daylight.mp3" },
    { title: "About A Storm", file: "about-a-storm.mp3" },
    { title: "Criterion", file: "criterion.mp3" },
    { title: "Blunderbuss", file: "blunderbuss.mp3" },
    { title: "Drawing Lines", file: "drawing-lines.mp3" }
]

// 2. Setup players and tracklist
const tracklist = document.getElementById("tracklist");

songs.forEach(function(song) {
    // 1. create a figure, a figcaption and an audio element
    const figure = document.createElement("figure");
    const figcaption = document.createElement("figcaption");
    const audio = document.createElement("audio");
    // 2. set the caption's text to the song title
    figcaption.textContent = song.title;
    // 3. set the audio's controls, preload and src
    audio.controls = true;
    audio.preload = "metadata";
    audio.src = AUDIO_BASE + song.file;
    // 4. put the caption and audio inside the figure
    figure.append(figcaption, audio)
    // 5. put the figure inside the tracklist
    tracklist.append(figure);
});

// 3. Play only one song at a time
const players = document.querySelectorAll("audio");
console.log("players found:", players.length);
const others = Array.from(players);

players.forEach(function (player) {
    player.addEventListener("play", function () {
        others.forEach(function (other) {
            if (other !== player) {
                other.pause();
            }
        });
    });
})