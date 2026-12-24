const welcomeMsg = document.getElementById("welcome-msg");
const currentDate = document.getElementById("current-date");
const navBtns = document.querySelectorAll(".nav-btn");
const pageSection = document.querySelectorAll(".page-section"); 
const userLocation = document.getElementById("user-location");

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


// TO-DO LIST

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

// WEATHER APP

const weatherContent = document.getElementById("weather-content");
const refreshWeather = document.getElementById("refresh-weather-btn");
const weatherLocation = document.getElementById("weather-location");


async function fetchWeather (lat, lon) {
    weatherContent.innerHTML = "<p>Ładowanie pogody...</p>";
    try {
        const response = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const weather = response.data.current_weather;
        const geoRes = await axios.get(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=pl`);
        const cityName = geoRes.data.locality || geoRes.data.city || "Kłodawa";
        weatherLocation.textContent = `📍 ${cityName}`;
        weatherContent.innerHTML = `<p>Temperatura: <strong>${weather.temperature}°C</strong></p><p>Wiatr: <strong>${weather.windspeed} km/h</strong></p>`;
        userLocation.textContent = `📍 ${cityName}`
    } catch (error) {
        weatherContent.innerHTML = "<p>Nie udało się pobrać pogody.</p>";
        console.error(error);
    }
}

function getLocationAndWeather () {
    weatherContent.innerHTML = "<p>Pobieranie lokalizacji...</p>";
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            fetchWeather(position.coords.latitude, position.coords.longitude, "Twoja lokalizacja");}, () => {
                fetchWeather(54.22, 18.63, "Kłodawa");
            })
    } else {
        fetchWeather(54.22, 18.63, "Kłodawa");
    }
    
}

getLocationAndWeather();
refreshWeather.addEventListener("click", getLocationAndWeather);

// NOTES

const quickNotes = document.getElementById("quick-notes");
const noteStatus = document.getElementById("note-status");

let noteTimeout;

quickNotes.addEventListener("input", () => {
    const note = quickNotes.value;

    localStorage.setItem("dashboard_note", JSON.stringify(note));
    clearTimeout(noteTimeout);
    noteStatus.textContent = "Zapisano automatycznie ✔️";
    noteTimeout = setTimeout(() => {
        noteStatus.textContent = "";
    }, 1500);
});

quickNotes.value = JSON.parse(localStorage.getItem("dashboard_note")) || "";

// CONTACT

const contactForm = document.getElementById("contact-form");
const contactName = document.getElementById("contact-name");
const contactEmail = document.getElementById("contact-email");
const contactMessage = document.getElementById("contact-message");
const contactFeddback = document.getElementById("contact-feedback");

let contactMessages = JSON.parse(localStorage.getItem("dashboard_messages")) || [];

let contactTimeout;

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearTimeout(contactTimeout);

    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const message = contactMessage.value.trim();

    if (name.length < 2) {
        contactFeddback.style.color = "#ef4444"; 
        contactFeddback.textContent = "Imię musi mieć co najmniej 2 znaki.";
        return 
    }

    if (!email.includes("@") || !email.includes(".")) {
        contactFeddback.textContent = "Podaj poprawny adres e-mail.";
        contactFeddback.style.color = "#ef4444";
        return
    }

    if (message.length < 10) {
        contactFeddback.textContent = "Wiadomość musi zawierać conajmniej 10 znaków.";
        contactFeddback.style.color = "#ef4444";
        return
    }

    const messageNote = {
        id: Date.now(),
        name: name,
        email: email,
        message: message
    }
    contactMessages.push(messageNote);

    localStorage.setItem("dashboard_messages", JSON.stringify(contactMessages));
    contactFeddback.textContent = "Wiadomość została wysłana! ✔️";
    contactFeddback.style.color = "#22c55e";
    contactForm.reset();

    contactTimeout = setTimeout(() => {
        contactFeddback.textContent = "";
    }, 2500);
    
});