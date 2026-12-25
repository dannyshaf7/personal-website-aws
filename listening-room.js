// 1. Data for the listening room page
const AUDIO_BASE = "https://dbshafer-media.s3.us-east-2.amazonaws.com/audio/the-ever-guest/";
const songs = [
    { title: "House of Cards", file: "house-of-cards.mp3" },
    { title: "Ivory Rose", file: "ivory-rose.mp3" },
    { title: "Whisky Surrender", file: "whisky-surrender.mp3" },
    { title: "I Wait", file: "i-wait.mp3" },
    { title: "Sunrise & Sleep", file: "sunrise-and-sleep.mp3" },
    { title: "Past Thin", file: "past-thin.mp3" },
    { title: "Daylight", file: "daylight.mp3" },
    { title: "About A Storm", file: "about-a-storm.mp3" },
    { title: "Criterion", file: "criterion.mp3" },
    { title: "Blunderbuss", file: "blunderbuss.mp3" },
    { title: "Drawing Lines", file: "drawing-lines.mp3" }
];

// 2. find page elements to control
const audio = document.getElementById("audio");
const currentTimeEl = document.querySelector(".current-time");
const durationEl = document.querySelector(".duration");
const nowPlaying = document.querySelector(".now-playing");
const tracklist = document.getElementById("tracklist");
const record = document.querySelector(".record");
const prevButton = document.querySelector(".prev");
const playPauseButton = document.querySelector(".play-pause");
const nextButton = document.querySelector(".next");

// 3. playTrack function to play a song
// which song is loaded: -1 means none yet
let currentIndex = -1;

function formatTime(seconds) {
    // before a song is loaded, audio.duration is NaN
    if (isNaN(seconds)) return "0:00";
    // 1. whole minutes
    const m = Math.floor(seconds / 60);
    // 2. leftover whole seconds
    const s = Math.floor(seconds % 60);
    // 3. return as m:ss
    return m + ":" + String(s).padStart(2, "0");
}

function playTrack(index) {
    currentIndex = index;
    // a. set audio.src to full URL for songs[index]
    audio.src = AUDIO_BASE + songs[index].file;
    // b. set nowPlaying's text to songs[index].tifortle
    nowPlaying.textContent = songs[index].title;
    audio.play();
    // c. find all the track buttons
    const buttons = tracklist.querySelectorAll("button");
    // d. remove current from every button
    buttons.forEach(function (button) {
        button.classList.remove("current");
    });
    // e. add current to this button
    buttons[index].classList.add("current");
}

function playNext() {
    // if on the last song, go to the first; otherwise go up by one
    let newIndex;
    if (currentIndex >= songs.length - 1) {
        newIndex = 0;
    } else {
        newIndex = currentIndex + 1;
    }
    playTrack(newIndex);
}

function playPrev() {
    // if on no song or the first song, go to the last; otherwise go down by one
    let newIndex;
    if (currentIndex <= 0) {
        newIndex = songs.length - 1;
    } else {
        newIndex = currentIndex - 1;
    }
    playTrack(newIndex);
}

function togglePlay() {
    // nothing chosen: start first song
    // a song is paused: resume it
    // a song is playing: pause it
    if (currentIndex === -1) {
        playTrack(0);
    } else if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

// 4. Clickable track list
songs.forEach(function (song, index) {
    // a. create an li and a button
    const li = document.createElement("li");
    const button = document.createElement("button");
    // b. set button text to song.title
    button.textContent = song.title;
    // c. Customize click behavior
    // click = play or pause if same song is clicked
    button.addEventListener("click", function() {
        if (index === currentIndex) {
            togglePlay();
        } else {
            playTrack(index);
        }
    });
    // d. put button inside the li
    li.append(button);
    // e. put the li inside the tracklist
    tracklist.append(li);
});

// 5. Spin record while music plays
// pause when it stops
audio.addEventListener("play", function() {
    // add the "playing" class to record
    record.classList.add("playing");
    playPauseButton.textContent = "⏸";
    playPauseButton.setAttribute("aria-label", "Pause");
});
audio.addEventListener("pause", function() {
    // remove the "playing" class from record
    record.classList.remove("playing");
    playPauseButton.textContent = "▶";
    playPauseButton.setAttribute("aria-label", "Play");
});
audio.addEventListener("loadedmetadata", function() {
    durationEl.textContent = formatTime(audio.duration);
});
audio.addEventListener("timeupdate", function() {
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

// 6. Player controls
playPauseButton.addEventListener("click", function() {
    togglePlay();
});
prevButton.addEventListener("click", function() {
    playPrev();
});
nextButton.addEventListener("click", function() {
    playNext();
});
