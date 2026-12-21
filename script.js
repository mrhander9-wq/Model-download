const downloadBtn = document.getElementById("downloadBtn");
const logs = document.getElementById("logs");

function addLog(message, type = "normal") {
    const line = document.createElement("p");
    line.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;

    if (type === "muted") line.className = "muted";
    if (type === "error") line.style.color = "#ff7777";

    logs.appendChild(line);
    logs.scrollTop = logs.scrollHeight;
}

downloadBtn.addEventListener("click", async () => {
    downloadBtn.disabled = true;
    downloadBtn.textContent = "Requesting...";

    logs.innerHTML = "";

    addLog("MODEL DOWNLOAD SYSTEM v1.0");
    addLog("Creating download request...");

    await new Promise(resolve => setTimeout(resolve, 700));

    addLog("Request created.");
    addLog("Telegram confirmation is not connected yet.", "muted");
    addLog("Waiting for administrator approval...");

    downloadBtn.textContent = "Waiting for approval";

    // Telegram API will be connected here.
});
