
const display = document.querySelector("h1");


const buttons = document.querySelectorAll(".container button");


buttons.forEach(button => {
    button.addEventListener("click", () => {
        display.textContent = button.textContent;
    });
});
