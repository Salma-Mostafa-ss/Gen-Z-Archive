const showsDetails = [
    {
        id: 1,
        title: "Monsters University",
        image: "../images/monester inc.png",
        story: "Mike Wazowski and James P. Sullivan are an inseparable pair, but that wasn't always the case. From the moment these two mismatched monsters met they couldn't stand each other.",
        trailerUrl: "https://www.youtube.com/embed/CGbgaHoapFM",
        songId: "FAmSGkVlwpE", 
        songTitle: "Monsters Theme Song"
    },
    {
        id: 2,
        title: "Toy Story",
        image: "../images/toy story.png",
        story: "A cowboy doll is profoundly threatened and jealous when a new spaceman action figure supplants him as top toy in a boy's bedroom.",
        trailerUrl: "https://www.youtube.com/embed/v-PjgYDrg70",
        songId: "II5xYEMh2ZY", 
        songTitle: "You've Got a Friend in Me"
    },
    {
        id: 3,
        title: "The Emperor's New Groove",
        image: "../images/casco.png",
        story: "Emperor Kuzco is turned into a llama by his ex-administrator Yzma, and must regain his throne with the help of a gentle village leader.",
        trailerUrl: "https://www.youtube.com/embed/r5tWkRmrHDA",
        songId: "geMb3nrNUZo",
        songTitle: "Perfect World"
    }
];

const params = new URLSearchParams(window.location.search);
let currentIndex = showsDetails.findIndex(show => show.id == (params.get("id") || 1));
if (currentIndex === -1) currentIndex = 0;

let ytPlayer;
let isPlaying = false;
let progressTimer;


const tag = document.createElement("script");
tag.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(tag);


function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player("youtube-audio-player", {
        height: "0",
        width: "0",
        videoId: showsDetails[currentIndex].songId,
        events: {
            onStateChange: onPlayerStateChange
        }
    });
}

function onPlayerStateChange(event) {
    const playBtn = document.getElementById("play-pause-btn");
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
        playBtn.textContent = "❚❚"; 
        startProgressUpdater();
    } else {
        isPlaying = false;
        playBtn.textContent = "▶"; 
        clearInterval(progressTimer);
    }
}


document.getElementById("play-pause-btn").addEventListener("click", function() {
    if (!ytPlayer || !ytPlayer.playVideo) return;
    if (isPlaying) {
        ytPlayer.pauseVideo();
    } else {
        ytPlayer.playVideo();
    }
});


function startProgressUpdater() {
    clearInterval(progressTimer);
    progressTimer = setInterval(function() {
        if (ytPlayer && ytPlayer.getCurrentTime) {
            const current = ytPlayer.getCurrentTime();
            const duration = ytPlayer.getDuration();
            if (duration > 0) {
                document.getElementById("song-progress").value = (current / duration) * 100;
                const mins = Math.floor(current / 60);
                const secs = Math.floor(current % 60).toString().padStart(2, "0");
                document.getElementById("song-time").textContent = `${mins}:${secs}`;
            }
        }
    }, 500);
}


document.getElementById("song-progress").addEventListener("input", function() {
    if (ytPlayer && ytPlayer.getDuration) {
        const seekTo = (this.value / 100) * ytPlayer.getDuration();
        ytPlayer.seekTo(seekTo, true);
    }
});


function renderShow(index) {
    const item = showsDetails[index];
    document.getElementById("char-img").src = item.image;
    document.getElementById("show-title").textContent = item.title;
    document.getElementById("show-story").textContent = item.story;
    document.getElementById("trailer-video").src = item.trailerUrl;
    document.getElementById("song-name").textContent = item.songTitle;
    document.getElementById("song-progress").value = 0;
    document.getElementById("song-time").textContent = "0:00";
    document.getElementById("play-pause-btn").textContent = "▶";
    isPlaying = false;

    if (ytPlayer && ytPlayer.cueVideoById) {
        ytPlayer.cueVideoById(item.songId);
    }
}

document.getElementById("next-btn").addEventListener("click", function() {
    currentIndex = (currentIndex + 1) % showsDetails.length;
    renderShow(currentIndex);
});

renderShow(currentIndex);