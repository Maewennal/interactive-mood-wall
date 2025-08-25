const moods = document.querySelectorAll(".moods button");
const message = document.getElementById("message");
const advice = document.getElementById("advice");
const streakEl = document.getElementById("streak");
const historyList = document.getElementById("historyList");
const ctx = document.getElementById("moodChart").getContext("2d");

let chart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['joy','stress','sleepy','excited'],
    datasets: [{
      label: 'Occurrences',
      data: [0,0,0,0],
      backgroundColor: ['#FFD580','#FF9999','#99CCFF','#FFCC99']
    }]
  },
  options: {
    responsive: true,
    plugins: {legend:{display:false}},
    scales: {y:{beginAtZero:true, precision:0}}
  }
});

function updateChart() {
  const counts = {joy:0, stress:0, sleepy:0, excited:0};
  history.slice(-7).forEach(h => counts[h.mood]++);
  chart.data.datasets[0].data = [counts.joy, counts.stress, counts.sleepy, counts.excited];
  chart.update();
}

const moodData = {
  joy: [
    {msg:"Awesome! Enjoy this happiness 😊", advice:"Share it with someone!"},
    {msg:"Your joy is contagious 😄", advice:"Try a creative activity!"}
  ],
  stress: [
    {msg:"Take a deep breath 😌", advice:"Try 5 minutes of meditation."},
    {msg:"Stress is normal 😓", advice:"Take a short break and drink water."}
  ],
  sleepy: [
    {msg:"You need some rest 😴", advice:"Take a short nap or stretch lightly."},
    {msg:"Sleep restores your energy 💤", advice:"Avoid screens 30 min before bed."}
  ],
  excited: [
    {msg:"Woohoo! So much energy 🤩", advice:"Channel it into a fun project!"},
    {msg:"Feeling super excited 😎", advice:"Try some dance or exercise!"}
  ]
};

const moodColors = {
  joy: "linear-gradient(to right, #FFF3B0, #FFD580)",
  stress: "linear-gradient(to right, #FFB3B3, #FF9999)",
  sleepy: "linear-gradient(to right, #B3D9FF, #99CCFF)",
  excited: "linear-gradient(to right, #FFD9B3, #FFCC99)"
};

let history = [];
let streak = 0;
let lastMood = "";

const moodBgColors = {
  joy: "#FFD580",
  stress: "#FF9999",
  sleepy: "#99CCFF",
  excited: "#FFCC99"
};

function updateHistory() {
  historyList.innerHTML = "";
  history.forEach((h, idx) => {
    const li = document.createElement("li");
    li.textContent = `${h.date} - ${h.mood}`;
    li.style.background = moodBgColors[h.mood];
    li.addEventListener("click", () => {
      if(confirm("Delete this entry?")) {
        history.splice(idx, 1);
        localStorage.setItem("moodHistory", JSON.stringify(history));
        updateHistory();
        updateChart();
      }
    });
    historyList.appendChild(li);
  });
}

function updateStreak() {
  streakEl.textContent = `Streak: ${streak} day(s) same mood`;
}

moods.forEach(btn => {
  btn.addEventListener("click", () => {
    const mood = btn.dataset.mood;
    const data = moodData[mood][Math.floor(Math.random() * moodData[mood].length)];

    message.textContent = data.msg;
    advice.textContent = "Advice: " + data.advice;
    document.body.style.background = moodColors[mood];

    const entry = {date: new Date().toLocaleDateString(), mood};
    history.push(entry);
    localStorage.setItem("moodHistory", JSON.stringify(history));
    updateHistory();
    updateChart();

    if(mood === lastMood) streak++;
    else streak = 1;
    lastMood = mood;
    localStorage.setItem("moodStreak", streak);
    localStorage.setItem("lastMood", lastMood);
    updateStreak();

    if(streak >= 3 && mood === "excited") alert("🎉 Surprise! You've been excited 3 times in a row!");
  });
});

updateHistory();
updateChart();
updateStreak();
 