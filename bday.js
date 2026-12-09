
// SCREEN NAVIGATION

const screens = {
    welcome: document.querySelector(".welcome"),
    birthday: document.getElementById("birthdayScreen"),
    gallery: document.getElementById("gallery"),
    final: document.getElementById("finalScreen")
};

function showScreen(screen) {
    Object.values(screens).forEach(s => s.classList.add("hidden"));
    screens[screen].classList.remove("hidden");
    window.scrollTo(0, 0);
}

document.getElementById("openBtn").onclick = () => showScreen("birthday");
document.getElementById("galleryBtn").onclick = () => showScreen("gallery");


// CREATE 42 PHOTOS

const memories = [];

for (let i = 1; i <= 37; i++) {
    memories.push({
        type: "photo",
        src: `asset/photo${i}.jpeg`,
        title: "",
        text: ""
    });
}


// SPECIAL PHOTO CAPTIONS

memories[0].title = "Happy Birthday, Potatooo! 🥔";
memories[0].text = "A little celebration for my favourite human.";

memories[5].title = "My Cutieeee ♡";
memories[5].text = "You have no idea how special you are.";
memories[7].title = "You are cutesttt in da world 😝";
memories[7].text = "lets stay together always";

memories[8].title = "to die by your hand is actually a blessing tho , Potatooo! 😝";
memories[8].text = "always be like this";

memories[10].title = "You are so stunning , Potatooo! 🙇🏼‍♂️";
memories[10].text = "alway shine like this";

memories[16].title = "lets take a photo together this jersey day , Potatooo! 🥔";
memories[16].text = "alway be happy potato";

memories[17].title = "aahh even tho this is second time this photo is appearing i want you to know how gorgeous you are";
memories[17].text = "maah potato.";

memories[13].title = "keep updating me like this, Potatooo! 🥔";
memories[13].text = "I absolutely love to every lil detail about youu.";

memories[29].title = "Apsara bhai🙇🏼‍♂️";
memories[29].text = "Even angels can`t compare 😭.";

memories[15].title = "This smile! 🥹";
memories[15].text = "Keep smiling like this, always.";

memories[30].title = "One of my favourites";
memories[30].text = "I hope we never run out of memories.";


// MIX PHOTOS AND VIDEOS

const mixedMemories = [];

memories.forEach((item, index) => {
    mixedMemories.push(item);

    if (index === 7) {
        mixedMemories.push({
            type: "video",
            src: "asset/memory1.mp4",
            title: "A little moment to remember ♡",
            text: "Some memories never get old."
        });
    }

    if (index === 19) {
        mixedMemories.push({
            type: "video",
            src: "asset/memory2.mp4",
            title: "Look at youuu! 🥹",
            text: "My fav video btw😝."
        });
    }

    if (index === 31) {
        mixedMemories.push({
            type: "video",
            src: "asset/memory3.mp4",
            title: "Forever a favourite memory 💗",
            text: "Here's to making many more."
        });
    }
});


// SLIDESHOW ELEMENTS

let currentMemory = 0;
let isPlaying = false;
let timer;

const content = document.getElementById("memoryContent");
const captionTitle = document.getElementById("captionTitle");
const captionText = document.getElementById("captionText");
const count = document.getElementById("memoryCount");
const music = document.getElementById("bgMusic");


// FINISH SLIDESHOW

function finishMemories() {
    isPlaying = false;
    music.pause();
    showScreen("final");
}


// PLAY MEMORIES

function playMemory() {
    if (!isPlaying) return;

    if (currentMemory >= mixedMemories.length) {
        finishMemories();
        return;
    }

    const item = mixedMemories[currentMemory];

    content.innerHTML = "";
    captionTitle.textContent = item.title;
    captionText.textContent = item.text;

    count.textContent =
        `${currentMemory + 1} / ${mixedMemories.length} ♡`;

    if (item.type === "photo") {

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = "Birthday memory";

        img.onerror = () => {
            captionText.textContent = "This photo could not be loaded.";
        };

        content.appendChild(img);

        timer = setTimeout(() => {
            currentMemory++;
            playMemory();
        }, item.title ? 5000 : 3000);

    } else {

        const video = document.createElement("video");

        video.src = item.src;
        video.muted = true;
        video.playsInline = true;
        video.controls = true;
        video.preload = "auto";

        content.appendChild(video);

        video.onended = () => {
            if (!isPlaying) return;

            timer = setTimeout(() => {
                currentMemory++;
                playMemory();
            }, 5000);
        };

       video.onerror = () => {
    clearTimeout(timer);
    currentMemory++;
    playMemory();
};

       video.play().catch(error => {
    console.log("Video playback error:", error);
    currentMemory++;
    playMemory();
});
    }}
// START SLIDESHOW AND MUSIC

document.getElementById("startMemories").onclick = () => {
    if (isPlaying) return;

    isPlaying = true;
    music.volume = 0.45;

    music.play().catch(error => console.log(error));

    document.getElementById("startMemories").style.display = "none";

    playMemory();
};


// BLOW THE CANDLES 🎂

document.getElementById("blowBtn").onclick = () => {

    document.querySelectorAll(".flame").forEach(flame => {
        flame.classList.add("off");
    });

    document.getElementById("wishText").textContent =
        "Yayyy! Your wish is on its way! 💗";

    document.getElementById("blowBtn").style.display = "none";

    setTimeout(() => {
        document.getElementById("birthdayMessage")
            .classList.remove("hidden");
    }, 1200);

};
