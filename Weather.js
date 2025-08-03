

const weeklyDataSets = [
    {
        emoji: ["⛅", "🌦️", "🌩️", "☀️", "❄️", "🌧️", "🌞"],
        days: ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"],
        temp: ["21°C", "16°C", "33°C", "6°C", "26°C", "14°C", "29°C"]
    },
    {
        emoji: ["☀️", "🌤️", "⛅", "🌥️", "🌦️", "🌧️", "🌞"],
        days: ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"],
        temp: ["30°C", "29°C", "28°C", "27°C", "26°C", "25°C", "24°C"]
    },
    {
        emoji: ["⛅", "🌧️", "🌩️", "⛅", "☁️", "❄️", "☀️"],
        days: ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"],
        temp: ["20°C", "21°C", "22°C", "23°C", "24°C", "25°C", "26°C"]
    }
];

let currentIndex = 0;

function updateForecast(index) {
    const data = weeklyDataSets[index];

    for (let i = 0; i < 7; i++) {
        document.querySelector(`.e${i + 1}`).textContent = data.emoji[i];
        document.querySelector(`.w${i + 1}`).textContent = data.days[i];
        document.querySelector(`.t${i + 1}`).textContent = data.temp[i];

        // Blink animation
        document.querySelector(`.e${i + 1}`).classList.add("blink");
        document.querySelector(`.w${i + 1}`).classList.add("blink");
        document.querySelector(`.t${i + 1}`).classList.add("blink");
    }

    setTimeout(() => {
        for (let i = 0; i < 7; i++) {
            document.querySelector(`.e${i + 1}`).classList.remove("blink");
            document.querySelector(`.w${i + 1}`).classList.remove("blink");
            document.querySelector(`.t${i + 1}`).classList.remove("blink");
        }
    }, 300);
}

function showPrev() {
    currentIndex = (currentIndex - 1 + weeklyDataSets.length) % weeklyDataSets.length;
    updateForecast(currentIndex);
}

function showNext() {
    currentIndex = (currentIndex + 1) % weeklyDataSets.length;
    updateForecast(currentIndex);
}

function showCurrent() {
    currentIndex = 0;
    updateForecast(currentIndex);
}

window.onload = () => {
    updateForecast(currentIndex);
};

const home = document.getElementById("HomePage");
const weather = document.getElementById("WeatherPage");

function gohome() {
    home.style.display = "block";
    weather.style.display = "none";
}

function goweather() {
    home.style.display = "none";
    weather.style.display = "block";
}

function showDetails(info) {
    document.getElementById('popupContent').innerText = info;
    document.getElementById('popupBox').classList.add('show');
}

function closePopup() {
    document.getElementById('popupBox').classList.remove('show');
}