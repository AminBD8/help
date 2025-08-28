// ===== Navbar Counts =====
let heartCount = parseInt(document.getElementById("heart-count").innerText);
let copyCount = parseInt(document.getElementById("count-copy").innerText);
let coins = parseInt(document.getElementById("available-coin").innerText);

// ===== Shared History Container =====
let historyDetails = document.getElementById("history-details");

// ===== Function to Add History Item =====
function addHistory(title, number) {
    let history = document.createElement("div");
    history.classList.add("flex", "justify-between", "items-center", "gap-4", "p-2", "mt-2", "shadow-md");
    history.innerHTML = `
        <div>
            <h1 class="text-[18px] font-bold">${title}</h1>
            <h2 class="text-[18px] text-gray-500">${number}</h2>
        </div>
        <h2 class="text-[16px] text-gray-400">${new Date().toLocaleTimeString()}</h2>
    `;
    historyDetails.appendChild(history);
}

// ===== National Emergency Card =====
document.getElementById("heart-icon").addEventListener("click", () => {
    heartCount++;
    document.getElementById("heart-count").innerText = heartCount;
});

document.getElementById("copy-button").addEventListener("click", () => {
    copyCount++;
    document.getElementById("count-copy").innerText = copyCount;

    let number = document.getElementById("copy-number").innerText;
    navigator.clipboard.writeText(number);
    alert("Number Copied: " + number);
});

document.getElementById("call-button").addEventListener("click", () => {
    let title = document.getElementById("add-to-history").innerText;
    let number = document.getElementById("copy-number").innerText;

    if (coins < 20) {
        alert("You Don't Have Enough Coin");
        return;
    }

    coins -= 20;
    document.getElementById("available-coin").innerText = coins;

    addHistory(title, number);
    alert(`${title}\nCalling: ${number}`);
});

// ===== Police Card =====
document.getElementById("police-heart-icon").addEventListener("click", () => {
    heartCount++;
    document.getElementById("heart-count").innerText = heartCount;
});

document.getElementById("police-copy-button").addEventListener("click", () => {
    copyCount++;
    document.getElementById("count-copy").innerText = copyCount;

    let policeNumber = document.getElementById("police-copy-number").innerText;
    navigator.clipboard.writeText(policeNumber);
    alert("Police Number Copied: " + policeNumber);
});

document.getElementById("police-call-button").addEventListener("click", () => {
    let policeTitle = document.getElementById("police-add-to-history").innerText;
    let policeNumber = document.getElementById("police-copy-number").innerText;

    if (coins < 20) {
        alert("You Don't Have Enough Coin");
        return;
    }

    coins -= 20;
    document.getElementById("available-coin").innerText = coins;

    addHistory(policeTitle, policeNumber);
    alert(`${policeTitle}\nCalling: ${policeNumber}`);
});

// ===== Clear Button =====
document.getElementById("clear-button").addEventListener("click", () => {
    historyDetails.innerHTML = "";
});