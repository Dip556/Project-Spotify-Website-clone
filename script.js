console.log("Lets write javascript");

let currentSong = new Audio();
let shuffleMode = false;
let repeatMode = false;

async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/");
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    let songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".m4a")) {
            songs.push(element.href.split("/").pop()); // Push full URL
        }
    }
    return songs;
}

const playThisSong = (track, pause = false) => {
    // let audio = new Audio(track);
    // audio.play();
    currentSong.src = track;
    if (!pause) {
        currentSong.play();

        // Change the play button to pause button
        playButton.src = "assets/pauseButton.svg";
    }

    // Change the song info in the play bar
    let songName = track.replaceAll("%20", " ").replaceAll("%5", " ").replace("Csongs C", " ");
    document.querySelector(".songInfo").innerHTML = songName;

}

async function Songs() {

    // Get the list of all the songs
    let songs = await getSongs();
    playThisSong(songs[0], true);

    // Artists for each song
    let artists = [
        "Arijit Singh, Anupam Roy",
        "Anuv Jain, Yashika Sikka",
        "Anupam Roy",
        "Protam, Raghav Chaitanya, Anurag Sharma",
        "Protam, Vishal Mishra, Neelesh Misra",
        "Protam, Arijit Singh, Qaisar-UI-Jafri, Sandeep",
        "Taal patar Shepai",
        "Gaurav Chatterji,Aasa Singh,Hansika Pareek,Pratik Gangavane,Hrishi Giridhar",
        "Arijit Singh"
    ];

    // Show the list of all the songs in the left pannel in the Library section
    let songUl = document.querySelector(".songList").getElementsByTagName("ul")[0]
    songs.forEach((song, index) => {
        let artistStr = artists[index];
        let artistsArray = artistStr.split(',').map(a => a.trim());
        let artistSpans = artistsArray.map((a, i) => `<span>${a}${i < artistsArray.length - 1 ? ',' : ''}</span>`).join('');
        songUl.innerHTML = songUl.innerHTML + `<li data-url="${song}">
                                                    <img  src="assets/img${index + 1}.png" alt="" height="60">
                                                    <div class="info">
                                                        <h3>${song.replaceAll("%20", " ").replaceAll("%5", " ").replace("Csongs C", " ")}</h3>
                                                        <a class="artists" href="">${artistSpans}</a>
                                                    </div>
                                                    <button><img class="invert" src="assets/playButton.svg" alt=""></button>
                                                </li>`;
    });

    // Show the list of all the songs in the small left pannel
    let smallSongUl = document.querySelector(".small_left_pannel .smallSongList ul");
    smallSongUl.innerHTML = ""; // Clear existing list
    songs.forEach((song, index) => {
        smallSongUl.innerHTML += `<li data-url="${song}">
                                    <img src="assets/img${index + 1}.png" alt="" height="50">
                                    <button><img class="invert" src="assets/playButton.svg" alt=""></button>
                                </li>`;
    });

    // Attach an event listener to each song in left_pannel
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.getElementsByTagName("h3")[0].innerText);
            playThisSong(e.getAttribute("data-url"));
        });
    });

    // Attach event listeners to play buttons in small_left_pannel
    Array.from(document.querySelectorAll(".small_left_pannel .smallSongList ul li button")).forEach((button, index) => {
        button.addEventListener("click", () => {
            playThisSong(songs[index]);
        });
    });

    // Attach event listeners to the play, next, and previous buttons
    playButton.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            playButton.src = "assets/pauseButton.svg";
        }
        else {
            currentSong.pause();
            playButton.src = "assets/playButton.svg";
        }
    });
    nextPlayBtn.addEventListener("click", () => {
        let currentIndex = songs.indexOf(currentSong.src.split("/").pop());
        let nextIndex;
        if (shuffleMode) {
            nextIndex = Math.floor(Math.random() * songs.length);
        } else {
            nextIndex = (currentIndex + 1) % songs.length;
        }
        playThisSong(songs[nextIndex]);
    });
    previousPlayBtn.addEventListener("click", () => {
        let currentIndex = songs.indexOf(currentSong.src.split("/").pop());
        let previousIndex = (currentIndex - 1 + songs.length) % songs.length;
        playThisSong(songs[previousIndex]);
    });

    // Add event listeners for shuffle and repeat buttons
    shuffleBtn.addEventListener("click", () => {
        shuffleMode = !shuffleMode;
        if (shuffleMode) {
            shuffleBtn.classList.add("active");
            shuffleBtn.focus();
        } else {
            shuffleBtn.classList.remove("active");
        }
    });
    shuffleBtn.addEventListener("blur", () => {
        if (shuffleMode) {
            setTimeout(() => shuffleBtn.focus(), 0);
        }
    });
    repeatBth.addEventListener("click", () => {
        repeatMode = !repeatMode;
        if (repeatMode) {
            repeatBth.classList.add("active");
            repeatBth.focus();
        } else {
            repeatBth.classList.remove("active");
        }
    });
    repeatBth.addEventListener("blur", () => {
        if (repeatMode) {
            setTimeout(() => repeatBth.focus(), 0);
        }
    });



    // Update the song time and duration as the song plays
    currentSong.addEventListener("timeupdate", () => {
        let currentTime = Math.floor(currentSong.currentTime);
        let duration = Math.floor(currentSong.duration);

        let currentMinutes = Math.floor(currentTime / 60);
        let currentSeconds = currentTime % 60;

        let durationMinutes = Math.floor(duration / 60);
        let durationSeconds = duration % 60;

        document.querySelector(".songTime").innerHTML = `${currentMinutes}:${currentSeconds < 10 ? "0" + currentSeconds : currentSeconds}`;

        document.querySelector(".songDuration").innerHTML = `${durationMinutes}:${durationSeconds < 10 ? "0" + durationSeconds : durationSeconds}`;

        // Update the slider value as the song plays
        document.querySelector(".slider").value = (currentTime / duration) * 100;

        // If the song has ended, handle repeat or play next song
        if (currentTime >= duration) {
            if (repeatMode) {
                currentSong.currentTime = 0;
                currentSong.play();
            } else {
                let currentIndex = songs.indexOf(currentSong.src.split("/").pop());
                let nextIndex;
                if (shuffleMode) {
                    nextIndex = Math.floor(Math.random() * songs.length);
                } else {
                    nextIndex = (currentIndex + 1) % songs.length;
                }
                playThisSong(songs[nextIndex]);
            }
        }
    });

    // Add event listener to the slider for seeking
    document.querySelector(".slider").addEventListener("input", (e) => {
        let seekTime = (e.target.value / 100) * currentSong.duration;
        currentSong.currentTime = seekTime;
    });

    // Add event listener to volume control
    document.querySelector(".volumeSlider").addEventListener("input", (e) => {
        currentSong.volume = e.target.value / 100;
    });





    // Play the first song
    // var audio = new Audio(songs[0]);
    // audio.play();

    // audio.addEventListener("loadData", () => {
    //     console.log(audio.duration, audio.currentSrc, audio.currentTime); 
    // The duration variable now holds the duration (in seconds) of the audio clip
    // });
}
Songs();