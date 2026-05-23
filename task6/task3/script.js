const counterEl = document.getElementById("counter");
const cpsEl = document.getElementById("cps");
const btn = document.getElementById("btn");

let count = parseInt(localStorage.getItem("clickerCount") || "0");
let startTime = parseFloat(localStorage.getItem("clickerStart") || "0");

counterEl.textContent = count;

btn.addEventListener("click", () => {
    if (count === 0) {
        startTime = Date.now();
        localStorage.setItem("clickerStart", startTime);
    }
    count++;
    localStorage.setItem("clickerCount", count);
    counterEl.textContent = count;

    const elapsed = (Date.now() - startTime) / 1000;
    const cps = elapsed > 0 ? (count / elapsed).toFixed(2) : "0.00";
    cpsEl.textContent = "Кликов в секунду: " + cps;
});

if (count > 0 && startTime > 0) {
    const elapsed = (Date.now() - startTime) / 1000;
    const cps = elapsed > 0 ? (count / elapsed).toFixed(2) : "0.00";
    cpsEl.textContent = "Кликов в секунду: " + cps;
}