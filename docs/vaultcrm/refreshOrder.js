// Supported on iPad for the Order entry point. Navigates away, so trigger it from an obvious action.
let button = document.createElement("button");
button.textContent = "Recalculate order";
button.onclick = () => ds.refreshOrder().then(console.log, console.warn);
document.body.appendChild(button);
