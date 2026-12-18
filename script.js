
function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");
}

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let plans = JSON.parse(localStorage.getItem("plans") || "[]");
let notes = JSON.parse(localStorage.getItem("notes") || "[]");

function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("plans", JSON.stringify(plans));
  localStorage.setItem("notes", JSON.stringify(notes));
}

function updateDashboard() {
  document.getElementById("totalTasks").textContent = tasks.length;
  document.getElementById("completedTasks").textContent =
    tasks.filter(t => t.done).length;
  document.getElementById("pendingTasks").textContent =
    tasks.filter(t => !t.done).length;
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;

  tasks.push({ text: input.value.trim(), done: false });
  input.value = "";
  saveData();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = task.text;
    if (task.done) span.classList.add("done");

    const complete = document.createElement("button");
    complete.textContent = task.done ? "Undo" : "Done";
    complete.onclick = () => {
      tasks[i].done = !tasks[i].done;
      saveData();
      renderTasks();
    };

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = () => {
      tasks.splice(i, 1);
      saveData();
      renderTasks();
    };

    li.append(span, complete, remove);
    list.appendChild(li);
  });

  updateDashboard();
}

function addPlan() {
  const input = document.getElementById("planInput");
  const date = document.getElementById("planDate").value;
  if (!input.value.trim() || !date) {
    alert("Enter a plan and select a date.");
    return;
  }

  plans.push({ text: input.value.trim(), date });
  input.value = "";
  saveData();
  renderPlans();
}

function renderPlans() {
  const list = document.getElementById("planList");
  list.innerHTML = "";

  plans.forEach((plan, i) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = plan.date + " - " + plan.text;

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = () => {
      plans.splice(i, 1);
      saveData();
      renderPlans();
    };

    li.append(span, remove);
    list.appendChild(li);
  });
}

function addNote() {
  const title = document.getElementById("noteTitle");
  const content = document.getElementById("noteContent");

  if (!title.value.trim() || !content.value.trim()) {
    alert("Enter note title and content.");
    return;
  }

  notes.push({ title: title.value.trim(), content: content.value.trim() });
  title.value = "";
  content.value = "";
  saveData();
  renderNotes();
}

function renderNotes() {
  const list = document.getElementById("notesList");
  list.innerHTML = "";

  notes.forEach((note, i) => {
    const card = document.createElement("div");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = note.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = note.content;

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = () => {
      notes.splice(i, 1);
      saveData();
      renderNotes();
    };

    card.append(heading, paragraph, remove);
    list.appendChild(card);
  });
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  if (!message) return;

  addChatMessage(message, "user");
  input.value = "";

  let reply = "I am your productivity demo assistant! Try organizing your tasks, making notes, or planning your day.";

  const lower = message.toLowerCase();

  if (lower.includes("hello") || lower.includes("hi")) {
    reply = "Hello! Welcome to SmartFlow AI. How can I help you?";
  } else if (lower.includes("task")) {
    reply = "Break your work into small tasks. Add them in My Tasks and complete them one by one.";
  } else if (lower.includes("time") || lower.includes("focus")) {
    reply = "Try a 25-minute focus session followed by a 5-minute break.";
  } else if (lower.includes("plan")) {
    reply = "Create a daily plan, prioritize your most important work, and follow your schedule.";
  }

  addChatMessage(reply, "bot");
}

function addChatMessage(text, type) {
  const box = document.getElementById("chatMessages");
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  box.appendChild(message);
  box.scrollTop = box.scrollHeight;
}

let remaining = 25 * 60;
let timerInterval = null;

function updateTimer() {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  document.getElementById("timer").textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

function startTimer() {
  if (timerInterval !== null) return;

  timerInterval = setInterval(() => {
    if (remaining > 0) {
      remaining--;
      updateTimer();
    } else {
      pauseTimer();
      alert("Focus session completed! Take a break.");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  remaining = 25 * 60;
  updateTimer();
}

renderTasks();
renderPlans();
renderNotes();
updateTimer();

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  localStorage.setItem("theme", isDark ? "dark" : "light");

  const button = document.getElementById("themeToggle");
  button.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Remember selected theme after refresh
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

const themeButton = document.getElementById("themeToggle");

if (themeButton) {
  themeButton.textContent =
    document.body.classList.contains("dark-mode")
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";
}

console.log("SmartFlow AI JavaScript Loaded");
// Live Date and Time
function updateDateTime() {
  const dateElement = document.getElementById("liveDateTime");

  if (dateElement) {
    const now = new Date();

    dateElement.textContent = now.toLocaleString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }
}

updateDateTime();
setInterval(updateDateTime, 1000);
window.addEventListener("load", function () {
  updateDateTime();
});
