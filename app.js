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
