// SONG DATABASE

const songs = [

    // 1960s
{
    title: "Hey Jude",
    artist: "The Beatles",
    album: "Hey Jude",
    year: 1968,
    genres: ["rock"],
    decade: "1960s",
    cover: "",
    audio: "audio/hey-jude.mp3",
    startTime: 1
},
{
    title: "Come Together",
    artist: "The Beatles",
    album: "Abbey Road",
    year: 1969,
    genres: ["rock"],
    decade: "1960s",
    cover: "",
    audio: "audio/come-together.mp3",
    startTime: 3
},
{
    title: "Paint It Black",
    artist: "The Rolling Stones",
    album: "Aftermath",
    year: 1966,
    genres: ["rock"],
    decade: "1960s",
    cover: "",
    audio: "audio/paint-it-black.mp3",
    startTime: 0
},
{
    title: "Fortunate Son",
    artist: "Creedence Clearwater Revival",
    album: "Willy and the Poor Boys",
    year: 1969,
    genres: ["rock"],
    decade: "1960s",
    cover: "",
    audio: "audio/fortunate-son.mp3",
    startTime: 0
},
{
    title: "Sweet Caroline",
    artist: "Neil Diamond",
    album: "Brother Love's Travelling Salvation Show",
    year: 1969,
    genres: ["pop"],
    decade: "1960s",
    cover: "",
    audio: "audio/sweet-caroline.mp3",
    startTime: 50
},
{
    title: "Bad Moon Rising",
    artist: "Creedence Clearwater Revival",
    album: "Green River",
    year: 1969,
    genres: ["rock"],
    decade: "1960s",
    cover: "",
    audio: "audio/bad-moon-rising.mp3",
    startTime: 37
},
{
    title: "House of the Rising Sun",
    artist: "The Animals",
    album: "The Animals",
    year: 1964,
    genres: ["rock"],
    decade: "1960s",
    cover: "",
    audio: "audio/house-of-the-rising-sun.mp3",
    startTime: 11
},
{
    title: "My Girl",
    artist: "The Temptations",
    album: "The Temptations Sing Smokey",
    year: 1964,
    genres: ["pop"],
    decade: "1960s",
    cover: "",
    audio: "audio/my-girl.mp3",
    startTime: 7
},
{
    title: "California Dreamin'",
    artist: "The Mamas & the Papas",
    album: "If You Can Believe Your Eyes and Ears",
    year: 1965,
    genres: ["pop"],
    decade: "1960s",
    cover: "",
    audio: "audio/california-dreamin.mp3",
    startTime: 43
},
{
    title: "I Want to Hold Your Hand",
    artist: "The Beatles",
    album: "Meet the Beatles!",
    year: 1963,
    genres: ["rock", "pop"],
    decade: "1960s",
    cover: "",
    audio: "audio/i-want-to-hold-your-hand.mp3",
    startTime: 16
},

    // 1970s
{
    title: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    year: 1975,
    genres: ["rock"],
    decade: "1970s",
    cover: "",
    audio: "audio/bohemian-rhapsody.mp3",
    startTime: 2
},
{
    title: "Dream On",
    artist: "Aerosmith",
    album: "Aerosmith",
    year: 1973,
    genres: ["rock"],
    decade: "1970s",
    cover: "",
    audio: "audio/dream-on.mp3",
    startTime: 0
},
{
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    album: "Led Zeppelin IV",
    year: 1971,
    genres: ["rock"],
    decade: "1970s",
    cover: "",
    audio: "audio/stairway-to-heaven.mp3",
    startTime: 0
},
{
    title: "Imagine",
    artist: "John Lennon",
    album: "Imagine",
    year: 1971,
    genres: ["pop"],
    decade: "1970s",
    cover: "",
    audio: "audio/imagine.mp3",
    startTime: 0
},
{
    title: "Superstition",
    artist: "Stevie Wonder",
    album: "Talking Book",
    year: 1972,
    genres: ["pop"],
    decade: "1970s",
    cover: "",
    audio: "audio/superstition.mp3",
    startTime: 26
},
{
    title: "Stayin' Alive",
    artist: "Bee Gees",
    album: "Saturday Night Fever",
    year: 1977,
    genres: ["pop"],
    decade: "1970s",
    cover: "",
    audio: "audio/stayin-alive.mp3",
    startTime: 2
},
{
    title: "Go Your Own Way",
    artist: "Fleetwood Mac",
    album: "Rumours",
    year: 1977,
    genres: ["rock"],
    decade: "1970s",
    cover: "",
    audio: "audio/go-your-own-way.mp3",
    startTime: 0
},
{
    title: "American Pie",
    artist: "Don McLean",
    album: "American Pie",
    year: 1971,
    genres: ["rock"],
    decade: "1970s",
    cover: "",
    audio: "audio/american-pie.mp3",
    startTime: 0
},
{
    title: "September",
    artist: "Earth, Wind & Fire",
    album: "The Best of Earth, Wind & Fire, Vol. 1",
    year: 1978,
    genres: ["pop"],
    decade: "1970s",
    cover: "",
    audio: "audio/september.mp3",
    startTime: 10
},
{
    title: "Heart of Gold",
    artist: "Neil Young",
    album: "Harvest",
    year: 1972,
    genres: ["rock"],
    decade: "1970s",
    cover: "",
    audio: "audio/heart-of-gold.mp3",
    startTime: 0
},

    // 1980s
  {
    title: "Africa",
    artist: "Toto",
    album: "Toto IV",
    year: 1982,
    genres: ["rock", "pop"],
    decade: "1980s",
    cover: "",
    audio: "audio/africa.mp3",
    startTime: 0
},
{
    title: "Take On Me",
    artist: "a-ha",
    album: "Hunting High and Low",
    year: 1985,
    genres: ["pop"],
    decade: "1980s",
    cover: "",
    audio: "audio/take-on-me.mp3",
    startTime: 17
},
{
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    album: "Appetite for Destruction",
    year: 1987,
    genres: ["rock"],
    decade: "1980s",
    cover: "",
    audio: "audio/sweet-child-o-mine.mp3",
    startTime: 0
},
{
    title: "Livin' on a Prayer",
    artist: "Bon Jovi",
    album: "Slippery When Wet",
    year: 1986,
    genres: ["rock"],
    decade: "1980s",
    cover: "",
    audio: "audio/livin-on-a-prayer.mp3",
    startTime: 18
},
{
    title: "Every Breath You Take",
    artist: "The Police",
    album: "Synchronicity",
    year: 1983,
    genres: ["rock", "pop"],
    decade: "1980s",
    cover: "",
    audio: "audio/every-breath-you-take.mp3",
    startTime: 0
},
{
    title: "With or Without You",
    artist: "U2",
    album: "The Joshua Tree",
    year: 1987,
    genres: ["rock"],
    decade: "1980s",
    cover: "",
    audio: "audio/with-or-without-you.mp3",
    startTime: 43
},
{
    title: "Never Gonna Give You Up",
    artist: "Rick Astley",
    album: "Whenever You Need Somebody",
    year: 1987,
    genres: ["pop"],
    decade: "1980s",
    cover: "",
    audio: "audio/never-gonna-give-you-up.mp3",
    startTime: 0
},
{
    title: "Beat It",
    artist: "Michael Jackson",
    album: "Thriller",
    year: 1983,
    genres: ["pop", "rock"],
    decade: "1980s",
    cover: "",
    audio: "audio/beat-it.mp3",
    startTime: 33
},
{
    title: "Don't Stop Believin'",
    artist: "Journey",
    album: "Escape",
    year: 1981,
    genres: ["rock"],
    decade: "1980s",
    cover: "",
    audio: "audio/dont-stop-believin.mp3",
    startTime: 0
},
{
    title: "I Wanna Dance with Somebody",
    artist: "Whitney Houston",
    album: "Whitney",
    year: 1987,
    genres: ["pop"],
    decade: "1980s",
    cover: "",
    audio: "audio/i-wanna-dance-with-somebody.mp3",
    startTime: 0
},

    // 1990s
   {
    title: "Wonderwall",
    artist: "Oasis",
    album: "(What's the Story) Morning Glory?",
    year: 1995,
    genres: ["rock", "indie"],
    decade: "1990s",
    cover: "",
    audio: "audio/wonderwall.mp3",
    startTime: 45
},
{
    title: "Basket Case",
    artist: "Green Day",
    album: "Dookie",
    year: 1994,
    genres: ["punk", "rock"],
    decade: "1990s",
    cover: "",
    audio: "audio/basket-case.mp3",
    startTime: 0
},
{
    title: "Losing My Religion",
    artist: "R.E.M.",
    album: "Out of Time",
    year: 1991,
    genres: ["rock"],
    decade: "1990s",
    cover: "",
    audio: "audio/losing-my-religion.mp3",
    startTime: 0
},
{
    title: "Creep",
    artist: "Radiohead",
    album: "Pablo Honey",
    year: 1992,
    genres: ["rock", "indie"],
    decade: "1990s",
    cover: "",
    audio: "audio/creep.mp3",
    startTime: 0
},
{
    title: "Zombie",
    artist: "The Cranberries",
    album: "No Need to Argue",
    year: 1994,
    genres: ["rock"],
    decade: "1990s",
    cover: "",
    audio: "audio/zombie.mp3",
    startTime: 45
},
{
    title: "Black Hole Sun",
    artist: "Soundgarden",
    album: "Superunknown",
    year: 1994,
    genres: ["rock"],
    decade: "1990s",
    cover: "",
    audio: "audio/black-hole-sun.mp3",
    startTime: 0
},
{
    title: "Torn",
    artist: "Natalie Imbruglia",
    album: "Left of the Middle",
    year: 1997,
    genres: ["pop"],
    decade: "1990s",
    cover: "",
    audio: "audio/torn.mp3",
    startTime: 45
},
{
    title: "No Scrubs",
    artist: "TLC",
    album: "FanMail",
    year: 1999,
    genres: ["pop"],
    decade: "1990s",
    cover: "",
    audio: "audio/no-scrubs.mp3",
    startTime: 45
},
{
    title: "Under the Bridge",
    artist: "Red Hot Chili Peppers",
    album: "Blood Sugar Sex Magik",
    year: 1992,
    genres: ["rock"],
    decade: "1990s",
    cover: "",
    audio: "audio/under-the-bridge.mp3",
    startTime: 0
},
{
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    year: 1991,
    genres: ["rock", "punk"],
    decade: "1990s",
    cover: "",
    audio: "audio/smells-like-teen-spirit.mp3",
    startTime: 0
},

    // 2000s
{
    title: "Mr. Brightside",
    artist: "The Killers",
    album: "Hot Fuss",
    year: 2004,
    genres: ["rock", "indie"],
    decade: "2000s",
    cover: "",
    audio: "audio/mr-brightside.mp3",
    startTime: 35
},
{
    title: "Seven Nation Army",
    artist: "The White Stripes",
    album: "Elephant",
    year: 2003,
    genres: ["rock", "indie"],
    decade: "2000s",
    cover: "",
    audio: "audio/seven-nation-army.mp3",
    startTime: 0
},
{
    title: "In the End",
    artist: "Linkin Park",
    album: "Hybrid Theory",
    year: 2000,
    genres: ["rock", "metal"],
    decade: "2000s",
    cover: "",
    audio: "audio/in-the-end.mp3",
    startTime: 0
},
{
    title: "Clocks",
    artist: "Coldplay",
    album: "A Rush of Blood to the Head",
    year: 2002,
    genres: ["rock", "indie"],
    decade: "2000s",
    cover: "",
    audio: "audio/clocks.mp3",
    startTime: 0
},
{
    title: "Hey Ya!",
    artist: "Outkast",
    album: "Speakerboxxx/The Love Below",
    year: 2003,
    genres: ["pop"],
    decade: "2000s",
    cover: "",
    audio: "audio/hey-ya.mp3",
    startTime: 0
},
{
    title: "Crazy",
    artist: "Gnarls Barkley",
    album: "St. Elsewhere",
    year: 2006,
    genres: ["pop"],
    decade: "2000s",
    cover: "",
    audio: "audio/crazy.mp3",
    startTime: 0
},
{
    title: "Chasing Cars",
    artist: "Snow Patrol",
    album: "Eyes Open",
    year: 2006,
    genres: ["rock", "indie"],
    decade: "2000s",
    cover: "",
    audio: "audio/chasing-cars.mp3",
    startTime: 0
},
{
    title: "Viva La Vida",
    artist: "Coldplay",
    album: "Viva la Vida or Death and All His Friends",
    year: 2008,
    genres: ["rock", "pop"],
    decade: "2000s",
    cover: "",
    audio: "audio/viva-la-vida.mp3",
    startTime: 0
},
{
    title: "Use Somebody",
    artist: "Kings of Leon",
    album: "Only by the Night",
    year: 2008,
    genres: ["rock"],
    decade: "2000s",
    cover: "",
    audio: "audio/use-somebody.mp3",
    startTime: 0
},
{
    title: "Rehab",
    artist: "Amy Winehouse",
    album: "Back to Black",
    year: 2006,
    genres: ["pop"],
    decade: "2000s",
    cover: "",
    audio: "audio/rehab.mp3",
    startTime: 0
},

    // 2010s
{
    title: "Riptide",
    artist: "Vance Joy",
    album: "Dream Your Life Away",
    year: 2014,
    genres: ["indie", "pop"],
    decade: "2010s",
    cover: "",
    audio: "audio/riptide.mp3",
    startTime: 0
},
{
    title: "Take Me to Church",
    artist: "Hozier",
    album: "Hozier",
    year: 2014,
    genres: ["indie", "pop"],
    decade: "2010s",
    cover: "",
    audio: "audio/take-me-to-church.mp3",
    startTime: 0
},
{
    title: "Ho Hey",
    artist: "The Lumineers",
    album: "The Lumineers",
    year: 2012,
    genres: ["indie"],
    decade: "2010s",
    cover: "",
    audio: "audio/ho-hey.mp3",
    startTime: 0
},
{
    title: "Somebody That I Used to Know",
    artist: "Gotye",
    album: "Making Mirrors",
    year: 2011,
    genres: ["pop", "indie"],
    decade: "2010s",
    cover: "",
    audio: "audio/somebody-that-i-used-to-know.mp3",
    startTime: 0
},
{
    title: "Royals",
    artist: "Lorde",
    album: "Pure Heroine",
    year: 2013,
    genres: ["pop"],
    decade: "2010s",
    cover: "",
    audio: "audio/royals.mp3",
    startTime: 0
},
{
    title: "Shake It Off",
    artist: "Taylor Swift",
    album: "1989",
    year: 2014,
    genres: ["pop"],
    decade: "2010s",
    cover: "",
    audio: "audio/shake-it-off.mp3",
    startTime: 0
},
{
    title: "Uptown Funk",
    artist: "Mark Ronson ft. Bruno Mars",
    album: "Uptown Special",
    year: 2014,
    genres: ["pop"],
    decade: "2010s",
    cover: "",
    audio: "audio/uptown-funk.mp3",
    startTime: 0
},
{
    title: "Stressed Out",
    artist: "Twenty One Pilots",
    album: "Blurryface",
    year: 2015,
    genres: ["pop", "rock"],
    decade: "2010s",
    cover: "",
    audio: "audio/stressed-out.mp3",
    startTime: 0
},
{
    title: "Believer",
    artist: "Imagine Dragons",
    album: "Evolve",
    year: 2017,
    genres: ["rock", "pop"],
    decade: "2010s",
    cover: "",
    audio: "audio/believer.mp3",
    startTime: 0
},
{
    title: "Old Town Road",
    artist: "Lil Nas X",
    album: "7",
    year: 2019,
    genres: ["country", "pop"],
    decade: "2010s",
    cover: "",
    audio: "audio/old-town-road.mp3",
    startTime: 0
}

];


// GAME VARIABLES
let progressInterval = null;
let currentSong = null;
let attempts = 1;
let selectedCategory = "";
let gameOver = false;
let progressAnimationFrame = null;
let playbackEndTime = 0;

// SNIPPET LENGTHS (seconds)
const snippetLengths = [2, 4, 7, 11, 16, 22];
// START GAME

function startGame(category) {

    selectedCategory = category;
    attempts = 1;
    gameOver = false;

    let availableSongs;

    if (category === "random") {
        availableSongs = songs;
    } else {
        availableSongs = songs.filter(song =>
            song.genres.includes(category) ||
            song.decade === category
        );
    }

    if (availableSongs.length === 0) {
        alert("There aren't any songs in this category yet!");
        return;
    }

    const randomNumber = Math.floor(
        Math.random() * availableSongs.length
    );

    currentSong = availableSongs[randomNumber];

    document.getElementById("home-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "block";

    document.getElementById("category-title").textContent =
        category === "random" ? "Random" : category;

    document.getElementById("game-message").textContent = "";

    document.getElementById("song-guess").value = "";

    // Hide previous song information
document.getElementById("song-information").style.display = "none";

document.getElementById("album-cover").style.display = "none";

document.getElementById("album-cover").src = "";

    document.getElementById("another-button").style.display = "none";

    updateAttempts();
    resetBars();
}


// UPDATE ATTEMPTS

function updateAttempts() {

    document.getElementById("attempt-number").textContent =
        "Attempt " + attempts + " of 6";

}


// RESET BARS

function resetBars() {

    const bars = document.querySelectorAll(".attempt-bar");

    bars.forEach(bar => {
        bar.className = "attempt-bar";
        bar.textContent = "";
    });

}


// SKIP SONG

function skipSong() {

    if (gameOver) return;

    const audio = document.getElementById("audio-player");
    const bars = document.querySelectorAll(".attempt-bar");

    bars[attempts - 1].classList.add("skipped");
    bars[attempts - 1].textContent = "SKIPPED";

    // Extend the playback limit if the song is already playing
    if (!audio.paused) {
        playbackEndTime = currentSong.startTime + snippetLengths[attempts];
    }

    nextAttempt();

}


// NEXT ATTEMPT

function nextAttempt() {

    if (attempts === 6) {

        revealSong();

    } else {

        attempts++;
        updateAttempts();

    }

}


// CHECK GUESS

// CHECK GUESS
function checkGuess() {
    if (gameOver) return;

    const input = document.getElementById("song-guess");
    const guess = input.value.trim().toLowerCase();

    if (guess === "") {
        document.getElementById("game-message").textContent =
            "Choose a song first!";
        return;
    }

    const bars = document.querySelectorAll(".attempt-bar");

    const correctAnswer =
        currentSong.title.toLowerCase() + " - " +
        currentSong.artist.toLowerCase();

    if (guess === correctAnswer) {

        bars[attempts - 1].classList.add("correct");
        bars[attempts - 1].textContent = "CORRECT!";
        gameOver = true;

        document.getElementById("game-message").textContent =
            "Correct! You got it!";

        revealSong();

    } else {

        bars[attempts - 1].classList.add("incorrect");
        bars[attempts - 1].textContent = "INCORRECT";

        input.value = "";

        if (attempts === 6) {
            revealSong();
        } else {
            nextAttempt();

            document.getElementById("game-message").textContent =
                "Not quite! Try again.";
        }
    }

    document.getElementById("song-suggestions").innerHTML = "";
}


// REVEAL SONG

function revealSong() {

    gameOver = true;

    document.getElementById("game-message").textContent =
        "The song was " + currentSong.title + "!";

    // Show album artwork
    const cover = document.getElementById("album-cover");

    if (currentSong.cover) {
        cover.src = currentSong.cover;
        cover.style.display = "block";
    } else {
        cover.style.display = "none";
     const audio = document.getElementById("audio-player");

audio.pause();
audio.ontimeupdate = null;
audio.currentTime = 0;

audio.play();   
    }

    // Show song information
    document.getElementById("song-information").style.display = "block";

    document.getElementById("song-title").textContent =
        currentSong.title;

    document.getElementById("artist-name").textContent =
        "Artist: " + currentSong.artist;

    document.getElementById("album-name").textContent =
        "Album: " + currentSong.album + " (" + currentSong.year + ")";

    document.getElementById("another-button").style.display = "inline-block";

}
// PLAY SONG

function playSong() {

    if (gameOver) return;

    const audio = document.getElementById("audio-player");
    const playButton = document.getElementById("play-button");
    const progressBar = document.getElementById("progress-bar");

    const startTime = currentSong.startTime || 0;

    if (audio.src !== new URL(currentSong.audio, document.baseURI).href) {

        if (progressAnimationFrame !== null) {
            cancelAnimationFrame(progressAnimationFrame);
            progressAnimationFrame = null;
        }

        audio.pause();
        audio.src = currentSong.audio;
        audio.load();

        playbackEndTime = startTime + snippetLengths[attempts - 1];

        audio.oncanplay = function () {

            audio.oncanplay = null;
            audio.currentTime = startTime;
            startPlayback();
        };

    } else if (audio.paused) {

    if (audio.currentTime >= playbackEndTime) {
        audio.currentTime = currentSong.startTime;
    }

    startPlayback();

}
    function startPlayback() {

        audio.play().then(function () {

            playButton.textContent = "▶ PLAYING...";

            if (progressAnimationFrame !== null) {
                cancelAnimationFrame(progressAnimationFrame);
            }

            function updateProgress() {

                if (audio.paused || gameOver) {
                    progressAnimationFrame = null;
                    return;
                }

                const elapsed = audio.currentTime - startTime;
                const totalLength = playbackEndTime - startTime;

                progressBar.style.width =
                    Math.min((elapsed / totalLength) * 100, 100) + "%";

                if (audio.currentTime >= playbackEndTime) {

                    audio.pause();
                    playButton.textContent = "▶ PLAY";
                    progressAnimationFrame = null;
                    return;
                }

                progressAnimationFrame = requestAnimationFrame(updateProgress);
            }

            updateProgress();

        }).catch(function (error) {
            console.log("Audio error:", error);
            playButton.textContent = "▶ PLAY";
        });
    }
}

// GO HOME

function goHome() {

    document.getElementById("game-screen").style.display = "none";
    document.getElementById("home-screen").style.display = "block";

}

// SONG SEARCH SUGGESTIONS

// SONG SEARCH SUGGESTIONS

document.addEventListener("DOMContentLoaded", function () {

    const songInput = document.getElementById("song-guess");
    const suggestionsBox = document.getElementById("song-suggestions");

    songInput.addEventListener("input", function () {

        const search = songInput.value.toLowerCase().trim();

        suggestionsBox.innerHTML = "";

        if (search === "") {
            return;
        }

        const matches = songs.filter(song => {
            const fullName = song.title + " - " + song.artist;
            return song.title.toLowerCase().includes(search) ||
       song.artist.toLowerCase().includes(search);
        });

        matches.forEach(song => {

            const suggestion = document.createElement("div");
            suggestion.classList.add("suggestion");
            suggestion.textContent = song.title + " - " + song.artist;

            suggestion.addEventListener("click", function () {
                songInput.value = song.title + " - " + song.artist;
                suggestionsBox.innerHTML = "";
            });

            suggestionsBox.appendChild(suggestion);

        });

    });

});

function playAgain() {
    const audio = document.getElementById("audio-player");

    audio.pause();
    audio.currentTime = 0;

    startGame(selectedCategory);
}