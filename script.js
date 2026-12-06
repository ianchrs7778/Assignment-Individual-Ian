function showWelcome() {
    const welcomeTarget = document.getElementById("welcomeMessage");
    if (!welcomeTarget) return;

    welcomeTarget.textContent =
        "Hello! Thank you for visiting Eddie's personal biodata website.";
}

function updateSiteDateTime() {
    const target = document.getElementById("live-datetime");
    if (!target) return;

    const now = new Date();

    const datePart = now.toLocaleDateString("en-MY", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

    const timePart = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });

    target.textContent = `${datePart} • ${timePart}`;
}

showWelcome();
updateSiteDateTime();
setInterval(updateSiteDateTime, 1000);