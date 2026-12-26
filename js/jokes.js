const timer = document.getElementById('timer');
let seconds = 0;
let minuts = 5;

function startTimer() {
    if (seconds === 0) {
        if (minuts === 0) {
            timer.textContent = "Ты потратил 5 минут своей жизни";
            audio.play();
            return; 
        }
        minuts--;
        seconds = 59;
    } else {
        seconds--;
    }
    timer.textContent = `${String(minuts).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    setTimeout(startTimer, 1000);
}
startTimer();



function playSound1() {
    const audio = new Audio('sounds/indexSounds/among-us-roundstart.mp3');
    audio.play();
}


const title = document.querySelector('.header_title');
function changeTitle() {
    const titles = [
        "Сайт от Хлеба",
        "ALTERGAN",
        "Тут много пасхалок",
        "do re mi do re do",
        "random()",
        "Тут игры будут",
        "Сайт для развлечения",
        "Tetoris",
        "Don't belive in T",
        " ",
        "Тут будет много всякой фигни",
        "Ghost and Pals",
        "--- -.- .- -.-",
        "Привет, Фанат Номер 1",
        "Я сын пекаря",
        "Голодный?",
        "Купите мне fx-CG100 ClassWiz® а я вам поцелуй",
        "0100 0011",
        "Я продал свою душу за шутку",
        "StarShip",
        "/images/indexImages/arimaKana2.jpg",
        "Human ft. SF-A2 Miki (я это сейчас слушаю)",
        "11123456789",
        "Buenas tardes",
        "244 УК",
        "/example.html",
        "說實話，我不知道該寫些什麼，所以……就這樣吧。或許它拆解開來，就成了類似門把之類的東西──麵糊。",
        "𝕜𝕚𝕣𝕚𝕖𝕤𝕙𝕜𝕚"
    ];
    const randomTitle = Math.floor(Math.random() * titles.length);
    title.textContent = titles[randomTitle];
}


const bodyColor = document.querySelector('body');
function randomColorBody() {
    const colors = [
        '#FF5733',
        '#33FF57',  
        '#3357FF',  
        '#F1C40F',  
        '#8E44AD', 
        '#E67E22', 
        '#2ECC71', 
        '#3498DB',
        '#141010',
    ];
    const randomColor = Math.floor(Math.random() * colors.length);
    bodyColor.style.backgroundColor = colors[randomColor];
}


function playSound2() {
    const audio = new Audio('sounds/indexSounds/deathPaletteSong.mp3');
    audio.play();
}


const headerColor = document.querySelector('header');
const imageChange = document.getElementById('catimg');

function changeAll() {
    theme();
    playSound1();
    changeTitle();
    randomColorBody();
    playSound2();

    const colors = [
        '#FF5733',
        '#33FF57',  
        '#3357FF',  
        '#F1C40F',  
        '#8E44AD', 
        '#E67E22', 
        '#2ECC71', 
        '#3498DB',
        '#141010',
    ];
    const randomColor = Math.floor(Math.random() * colors.length);
    headerColor.style.backgroundColor = colors[randomColor];

    imageChange.src = "images/indexImages/deathPaletteImg1.jpg";
}

function bomb() {
    const bombImg = document.getElementsByClassName('bombImg')[0];
    bombImg.classList.remove("hidden");
    bombImg.classList.add("visible");

    const audio = new Audio("sounds/indexSounds/huge-explosion-87823.mp3");
    audio.play();
    for (let i = 0; i < 100; i++) {
    setTimeout(() => {
            audio.play();
        }, 7000);
    }
}



const inputPassword = document.getElementById("passwordOneJoke");
const passwordOneStatus = document.getElementById("passwordOneStatus");

function verify() {
    const value = inputPassword.value;

    if (value === "88005553535") {
        inputPassword.disabled = true;
        passwordOneStatus.classList.remove("red");
        passwordOneStatus.classList.add("yellow");
        passwordOneStatus.textContent = "Ожидайте...";
        setTimeout(() => {
            secret("1")
        }, Math.floor(Math.random() * 3000));
    } else if (value === "8800") {
        passwordOneStatus.classList.remove("red");
        passwordOneStatus.classList.add("yellow");
        passwordOneStatus.textContent = "На верном пути";
    }  else if (value === "kana" || value === "Kana" || value === "arima" || value === "Arima" || value === "arima kana" || value === "Arima Kana" || value === "kana arima" || value === "Kana Arima" || value === "кана" || value === "Кана" || value === "арима" || value === "Арима" || value === "арима кана" || value === "Арима Кана" || value === "кана арима" || value === "Кана Арима") {
        inputPassword.disabled = true;
        passwordOneStatus.classList.remove("red");
        passwordOneStatus.classList.add("yellow");
        passwordOneStatus.textContent = "Ожидайте...";
        setTimeout(() => {
            secret("2")
        }, Math.floor(Math.random() * 3000));
    } else if (value === "123456") {
        inputPassword.disabled = true;
        passwordOneStatus.classList.remove("red");
        passwordOneStatus.classList.add("yellow");
        passwordOneStatus.textContent = "Нет";
    } else {
        passwordOneStatus.classList.remove("green");
        passwordOneStatus.classList.remove("yellow");
        passwordOneStatus.classList.add("red");
        passwordOneStatus.textContent = "Не верно";
    } 
}


inputPassword.addEventListener("input", verify);

function secret(id) {
    if (id = "1") {
        passwordOneStatus.classList.remove("yellow");
        passwordOneStatus.classList.add("green");
        passwordOneStatus.textContent = "Верно. https://t.me/+u_W0wQn7625kOGNk Одноразовая ссылка"; 
    } else if (id = "2") {
        passwordOneStatus.classList.remove("yellow");
        passwordOneStatus.classList.add("green");
        passwordOneStatus.textContent = "Верно. Пожалуйста обратитесь к Хлебу, он помолиться за Вас Ариме Кане"; 
    }
}

function aboutMe() {
    
}

/*
R1 + C15 = ctrl/alt...
R1 + C14 = 
R1 + C13 = 6
R1 + C12 = 5
R1 + C11 = 4
R1 + C10 = borrar
R1 + C9 = 0
R1 + C8 = ``
R1 + C7 = 
R1 + C6 = +
R1 + C5 = y
R1 + C4 = t
R1 + C3 = idk
R1 + C2 = Bloq Mayús
R1 + C1 = tab

R1 + (R1 + 3) = off PC

R4 + C11 = no numbers 
R4 + C10 = down

R5 + C14 = left
````00022222222222222222222       22 222+ 222ll****   0000*/
