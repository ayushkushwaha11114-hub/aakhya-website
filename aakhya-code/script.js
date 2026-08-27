 // =====================================================
// AAKHYA WEBSITE
// =====================================================


// ELEMENTS

const opening = document.getElementById("opening");
const website = document.getElementById("website");
const openWebsite = document.getElementById("openWebsite");

const momentModal = document.getElementById("momentModal");
const modalBox = document.getElementById("modalBox");

const modalEmoji = document.getElementById("modalEmoji");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const modalImage = document.getElementById("modalImage");
const modalVideo = document.getElementById("modalVideo");
const photoLoading = document.getElementById("photoLoading");

const mainSong = document.getElementById("mainSong");
const cuteSound = document.getElementById("cuteSound");
const angrySound = document.getElementById("angrySound");
const funnySound = document.getElementById("funnySound");
const foodSound = document.getElementById("foodSound");


// =====================================================
// EXACT FOLDER
// =====================================================

const IMAGE_FOLDER = "./image/";


// =====================================================
// MOMENTS
// =====================================================

const moments = {

    cute: {
        emoji: "🥰",
        title: "Our Pyari Aakhya ❤️",
        text: "Harkatein chahe kitni bhi funny ho, Aakhya ka dil bahut pyara hai. 🥰",
        file: "aakhya.jpg",
        type: "image",
        rain: ["🌸", "🌷", "💗", "❤️", "✨"],
        sound: cuteSound
    },

    angry: {
        emoji: "😡",
        title: "Aakhya Ka Gussa 😤",
        text: "Chhoti si baat... aur madam ka face red mode mein. 😂",
        file: "gussa.jpg",
        type: "image",
        rain: ["😡", "😤", "💢", "🔥"],
        sound: angrySound
    },

    funny: {
        emoji: "🤪",
        title: "Aakhya Ki Harkatein 😂",
        text: "Seedhi-saadhi hai... bas harkatein thodi funny hain. 🤣",
        file: "funny.jpg",
        type: "image",
        rain: ["😂", "🤣", "🤪", "✨"],
        sound: funnySound
    },

    food: {
        emoji: "🍜",
        title: "Aakhya ♥ Fast Food",
        text: "Maggi, Chowmein aur Momos... bas naam sunte hi mood good. 😂",
        file: "momos.jpg.mp4",
        type: "video",
        rain: ["🥟", "🍜", "🍕", "😋", "✨"],
        sound: foodSound
    },

    phone: {
        emoji: "📱",
        title: "Aakhya — Phone Queen 👑",
        text: "Phone haath mein ho toh duniya se connection optional. 😂",
        file: "phone.jpg",
        type: "image",
        rain: ["📱", "💬", "😂", "✨"],
        sound: funnySound
    },

    rakhi: {
        emoji: "🎀",
        title: "Happy Raksha Bandhan, Aakhya ❤️",
        text: "Door hai toh kya hua... apnapan hamesha paas hai. 🎀",
        file: "aakhya.jpg",
        type: "image",
        rain: ["🎀", "🌸", "❤️", "✨", "🌷"],
        sound: cuteSound
    }

};


// =====================================================
// OPEN WEBSITE
// =====================================================

openWebsite.addEventListener("click", function () {

    if (mainSong) {
        mainSong.currentTime = 0;
        mainSong.play().catch(() => {});
    }

    opening.style.transition = "opacity .6s ease";
    opening.style.opacity = "0";

    setTimeout(() => {

        opening.style.display = "none";
        website.classList.remove("hidden");

    }, 600);

});


// =====================================================
// OPEN MOMENT
// =====================================================

function openMoment(type) {

    const data = moments[type];

    if (!data) {
        console.error("Moment nahi mila:", type);
        return;
    }


    // TEXT

    modalEmoji.textContent = data.emoji;
    modalTitle.textContent = data.title;
    modalText.textContent = data.text;


    // RESET IMAGE

    modalImage.style.display = "none";
    modalImage.removeAttribute("src");


    // RESET VIDEO

    modalVideo.style.display = "none";
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();


    // LOADING

    photoLoading.style.display = "flex";
    photoLoading.innerHTML = data.emoji;


    // EXACT FILE PATH

    const filePath =
        IMAGE_FOLDER + data.file;


    console.log(
        "Opening:",
        filePath
    );


    // =================================================
    // IMAGE
    // =================================================

    if (data.type === "image") {

        modalImage.onload = function () {

            console.log(
                "PHOTO LOADED:",
                filePath
            );

            photoLoading.style.display =
                "none";

            modalImage.style.display =
                "block";
        };


        modalImage.onerror = function () {

            console.error(
                "PHOTO NOT FOUND:",
                filePath
            );

            photoLoading.innerHTML =
                "📷<br><small>" +
                data.file +
                " nahi mili</small>";
        };


        modalImage.src =
            filePath;
    }


    // =================================================
    // VIDEO
    // =================================================

    if (data.type === "video") {

        modalVideo.onloadeddata =
            function () {

                console.log(
                    "VIDEO LOADED:",
                    filePath
                );

                photoLoading.style.display =
                    "none";

                modalVideo.style.display =
                    "block";

                modalVideo.play()
                    .catch(() => {});
            };


        modalVideo.onerror =
            function () {

                console.error(
                    "VIDEO NOT FOUND:",
                    filePath
                );

                photoLoading.innerHTML =
                    "🎥<br><small>" +
                    data.file +
                    " nahi mili</small>";
            };


        modalVideo.src =
            filePath;

        modalVideo.load();
    }


    // OPEN POPUP

    momentModal.classList.add("active");


    // SOUND

    playSound(data.sound);


    // EMOJI RAIN

    createRain(
        data.rain,
        type
    );


    // ANGRY EFFECT

    modalBox.classList.remove("angry");

    if (type === "angry") {

        void modalBox.offsetWidth;

        modalBox.classList.add("angry");
    }

}


// =====================================================
// CLOSE MOMENT
// =====================================================

function closeMoment() {

    momentModal.classList.remove("active");

    modalVideo.pause();

}


// =====================================================
// SOUND
// =====================================================

function playSound(sound) {

    const sounds = [
        cuteSound,
        angrySound,
        funnySound,
        foodSound
    ];


    sounds.forEach(audio => {

        if (!audio) return;

        audio.pause();
        audio.currentTime = 0;

    });


    if (sound) {
        sound.play().catch(() => {});
    }

}


// =====================================================
// EMOJI RAIN
// =====================================================

function createRain(emojis, type) {

    const amount =
        type === "angry"
            ? 45
            : 30;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const emoji =
            document.createElement("div");


        emoji.className =
            "rain-item";


        emoji.textContent =
            emojis[
                Math.floor(
                    Math.random()
                    * emojis.length
                )
            ];


        emoji.style.left =
            Math.random() * 100 + "vw";


        emoji.style.setProperty(
            "--size",
            (25 + Math.random() * 35) + "px"
        );


        emoji.style.setProperty(
            "--duration",
            (2.5 + Math.random() * 2.5) + "s"
        );


        emoji.style.animationDelay =
            Math.random() * .5 + "s";


        document.body.appendChild(emoji);


        setTimeout(() => {
            emoji.remove();
        }, 6000);

    }

}


// =====================================================
// SCROLL
// =====================================================

function goToMoments() {

    document
        .getElementById("moments")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// =====================================================
// FINAL SURPRISE
// =====================================================

function finalSurprise() {

    document
        .getElementById("finalModal")
        .classList.add("active");


    playSound(cuteSound);


    createRain(
        [
            "❤️",
            "🌸",
            "🎀",
            "✨",
            "💗"
        ],
        "cute"
    );

}


// =====================================================
// CLOSE FINAL
// =====================================================

function closeFinal() {

    document
        .getElementById("finalModal")
        .classList.remove("active");

}


// =====================================================
// OUTSIDE CLICK
// =====================================================

momentModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === momentModal
        ) {
            closeMoment();
        }

    }
);


const finalModal =
    document.getElementById("finalModal");


finalModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === finalModal
        ) {
            closeFinal();
        }

    }
);


// =====================================================
// ESC
// =====================================================

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeMoment();
            closeFinal();

        }

    }
);