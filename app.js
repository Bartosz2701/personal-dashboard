const welcomeMsg = document.getElementById("welcome-msg");
const currentDate = document.getElementById("current-date");
const navBtns = document.querySelectorAll(".nav-btn");
const pageSection = document.querySelectorAll(".page-section"); 

const hour = new Date().getHours();

if (hour < 12) {
    welcomeMsg.textContent = "Dzień dobry.";
    
} else if (hour < 18) {
    welcomeMsg.textContent = "Miłego popołudnia."
    
} else {
    welcomeMsg.textContent = "Dobry wieczór."
}
currentDate.textContent = new Date().toLocaleDateString();

navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const sectionId = btn.dataset.section;
        pageSection.forEach(section => {
            section.classList.add("hidden");
        });
        document.getElementById(sectionId).classList.remove("hidden");
        navBtns.forEach(b => {
            b.classList.remove("active");
        });
        btn.classList.add("active");
    });
});

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const tasksList = document.getElementById("tasks-list");

let tasks = [];

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();
    if(!text){return};

    let task = {
        id: Date.now(),
        text: text,
        completed: false
    }

    tasks.push(task);
    taskInput.value = "";

    saveTasks();
    renderTasks();
});

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks () {
    tasksList.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        if(task.completed === true){
            li.classList.add("completed");
        }
        li.innerHTML =  `<span>${task.text}</span><button class="complete-btn" data-id="${task.id}">✔️</button><button class="delete-btn" data-id="${task.id}">🗑️</button>`
        tasksList.appendChild(li);
    });
}

tasksList.addEventListener("click", (event) => {
    const clicked = event.target.closest("button");
    if(!clicked) {return};
    const id = Number(clicked.dataset.id);

    if (clicked.classList.contains("complete-btn")) {
        const task = tasks.find(t => t.id === id);
        if (task) {task.completed = !task.completed}
    }
    if (clicked.classList.contains("delete-btn")) {
        tasks = tasks.filter(t => t.id !== id);
    }

    saveTasks();
    renderTasks();
});

tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();
