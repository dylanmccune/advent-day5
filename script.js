// 1. grab the glass from the page
glass = document.querySelector(".magnifying-glass")
const candies = document.querySelectorAll(".object");

// 2. remember where the glass is (x and y)
let x = 0
let y = 0

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) {
        return;
    }

    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 10
    if (event.key === "ArrowDown") y += 10

    if (event.key === "ArrowRight") x += 10
    if (event.key === "ArrowLeft") x -= 10


    // c. limit: don't let them leave the desk
    x = clamp(x, 0, 600)
    y = clamp(y, 0, 300)
    // d. move: put the glass at the new position

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    // e. check: is the glass on the website object?
    // e. check
    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
        } else {
            candy.classList.remove("big")
        }
    }
};