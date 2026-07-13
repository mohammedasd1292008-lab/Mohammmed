// تاريخ الفرح
const targetDate = new Date(2026, 7, 13, 0, 0, 0).getTime();

// عناصر العداد
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

// تحديث العداد
function updateCountdown() {

    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {

        days.innerHTML = "00";
        hours.innerHTML = "00";
        minutes.innerHTML = "00";
        seconds.innerHTML = "00";

        return;
    }

    days.innerHTML = Math.floor(distance / (1000 * 60 * 60 * 24));

    hours.innerHTML = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    minutes.innerHTML = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    seconds.innerHTML = Math.floor((distance % (1000 * 60)) / 1000);

}

updateCountdown();

setInterval(updateCountdown, 1000);

// تشغيل الموسيقى

const music = document.getElementById("music");
const playBtn = document.getElementById("playMusic");

playBtn.onclick = () => {

    if (music.paused) {

        music.play();

        playBtn.innerHTML = "⏸️ إيقاف الموسيقى";

    } else {

        music.pause();

        playBtn.innerHTML = "🎵 تشغيل الموسيقى";

    }

};

// القلوب المتحركة

const hearts = document.getElementById("hearts");

setInterval(() => {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.top = "100vh";

    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    heart.style.animation = "float 6s linear forwards";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 6000);

}, 300);

// حركة القلوب

const style = document.createElement("style");

style.innerHTML = `

@keyframes float{

0%{

transform:translateY(0) scale(1);

opacity:1;

}

100%{

transform:translateY(-120vh) scale(2);

opacity:0;

}

}

`;

document.head.appendChild(style);

// تأكيد الحضور

document.getElementById("send").addEventListener("click", () => {

    const name = document.getElementById("name").value.trim();

    const guests = document.getElementById("guests").value;

    if (name === "") {

        alert("من فضلك اكتب اسمك ❤️");

        return;

    }

    alert(
`شكراً ${name} ❤️

تم تسجيل حضورك بنجاح.

عدد الأفراد: ${guests}`
    );

    document.getElementById("name").value = "";

    document.getElementById("guests").value = "1";

});