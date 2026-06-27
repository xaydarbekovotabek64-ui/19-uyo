const input = document.getElementById("inptp");
const btn = document.getElementById("btn");
const number = document.getElementById("number");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const color = document.getElementById("inptc");

let count = 0;

btn.addEventListener("click", () => {
    if (input.value !== "" && !isNaN(input.value)) {
        count = Number(input.value);
        number.textContent = count;
    }
});

plus.addEventListener("click", () => {
    count++;
    number.textContent = count;
});

minus.addEventListener("click", () => {
    count--;
    number.textContent = count;
});

color.addEventListener("input", () => {
    number.style.color = color.value;
});

color.addEventListener("input", () => {
    number.style.color = color.value;
});