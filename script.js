
const intro = document.getElementById("intro");
const startButton = document.getElementById("startButton");

const envelopeScene = document.getElementById("envelopeScene");
const envelopeWrapper = document.getElementById("envelopeWrapper");
const envelope = document.querySelector(".envelope");

const letterScene = document.getElementById("letterScene");
const letterText = document.getElementById("letterText");
const signature = document.getElementById("signature");

const musicControl = document.getElementById("musicControl");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");
const musicStatus = document.getElementById("musicStatus");
const backgroundMusic = document.getElementById("backgroundMusic");

const petalsContainer = document.getElementById("petals");

let isOpening = false;
let isTyping = false;
let musicPlaying = false;

const message = `شاید هیچ‌وقت نتونم با کلماتم تمام
محبت‌ها و زحمت‌هات رو جبران کنم.

اما می‌خوام بدونی که بودنت
یکی از قشنگ‌ترین نعمت‌های زندگی منه.

ممنونم برای تمام مهربونی‌هات،
برای تمام لحظه‌هایی که کنارم بودی
و برای عشقی که هیچ‌وقت تموم نمی‌شه.

امیدوارم همیشه دلت شاد،
لبخندت موندگار و دنیات پر از آرامش باشه.

این هدیه کوچیک تقدیم به تو،
به خاطر تمام بزرگی قلبت... ❤️`;


/* STEP 1: START */

startButton.addEventListener("click", () => {

    intro.classList.add("hidden");
    envelopeScene.classList.remove("hidden");

});


/* STEP 2: OPEN ENVELOPE */

envelopeWrapper.addEventListener("click", () => {

    if (isOpening) return;

    isOpening = true;

    // شروع خودکار موسیقی با کلیک روی پاکت
    backgroundMusic.volume = 0.45;

    backgroundMusic.play()
        .then(() => {
            musicPlaying = true;
        })
        .catch((error) => {
            console.log("پخش خودکار موسیقی انجام نشد:", error);
        });

    envelope.classList.add("open");

    setTimeout(() => {

        envelopeScene.classList.add("hidden");

        letterScene.classList.remove("hidden");

        startTyping();

    }, 1700);

});


/* STEP 3: TYPE LETTER */

function startTyping() {

    if (isTyping) return;

    isTyping = true;

    let index = 0;

    const speed = 43;

    letterText.textContent = "";

    signature.classList.add("hidden");

    // دکمه موسیقی نمایش داده نمی‌شود
    musicControl.classList.add("hidden");

    function typeCharacter() {

        if (index < message.length) {

            letterText.textContent += message.charAt(index);

            index++;

            letterScene.scrollTop = letterScene.scrollHeight;

            setTimeout(typeCharacter, speed);

        } else {

            isTyping = false;

            signature.classList.remove("hidden");

            letterScene.scrollTop = letterScene.scrollHeight;

        }

    }

    typeCharacter();

}


/* STEP 4: FALLING PETALS */

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    const startPosition = Math.random() * 100;
    const duration = 9 + Math.random() * 10;
    const delay = Math.random() * 5;
    const size = 9 + Math.random() * 12;

    petal.style.left = startPosition + "%";
    petal.style.width = size + "px";
    petal.style.height = size * 1.4 + "px";
    petal.style.animationDuration = duration + "s";
    petal.style.animationDelay = delay + "s";

    petalsContainer.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, (duration + delay) * 1000);

}

for (let i = 0; i < 14; i++) {

    createPetal();

}

setInterval(createPetal, 1000);
