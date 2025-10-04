// === Quiz Data ===
const quizData = [
  { 
    question: "Q1: Which language runs in a web browser?",
    options: ["Python", "C", "Java", "JavaScript"],
    answer: "JavaScript"
  },
  { 
    question: "Q2: What does CSS stand for?",
    options: ["Creative Style System", "Cascading Style Sheets", "Computer Styled Section", "Code Styling Syntax"],
    answer: "Cascading Style Sheets"
  },
  { 
    question: "Q3: Which tag is used for the largest heading in HTML?",
    options: ["h6", "h3", "h1", "p"],
    answer: "<h1>"
  }
];

// === Load Quiz ===
function loadQuiz() {
  const quizContainer = document.getElementById("quiz");
  quizContainer.innerHTML = "";

  quizData.forEach((q, index) => {
    let qElem = document.createElement("div");
    qElem.innerHTML = `<p>${q.question}</p>`;
    
    q.options.forEach(opt => {
      qElem.innerHTML += `
        <label>
          <input type="radio" name="q${index}" value="${opt}"> ${opt}
        </label>`;
    });
    quizContainer.appendChild(qElem);
  });
}
loadQuiz();

// === Submit Quiz ===
function submitQuiz() {
  let score = 0;
  quizData.forEach((q, index) => {
    let selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && selected.value === q.answer) {
      score++;
    }
  });

  document.getElementById("quizResult").textContent = 
    `✅ You scored ${score} out of ${quizData.length}`;
}

// === API Fetch Example (Weather) ===
function fetchWeather() {
  const weatherBox = document.getElementById("weatherData");
  weatherBox.textContent = "⏳ Fetching weather data...";

  fetch("https://api.open-meteo.com/v1/forecast?latitude=28.6&longitude=77.2&current_weather=true")
    .then(response => response.json())
    .then(data => {
      let temp = data.current_weather.temperature;
      let wind = data.current_weather.windspeed;
      weatherBox.textContent = `🌡 Temp: ${temp}°C | 💨 Wind: ${wind} km/h (Delhi Example)`;
    })
    .catch(() => {
      weatherBox.textContent = "⚠️ Failed to fetch weather data.";
    });
}
