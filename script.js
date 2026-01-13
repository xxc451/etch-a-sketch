const container = document.querySelector(".container");
const button = document.querySelector("button");

function createGrid(rows) {
    const width = Math.floor(1000 / rows);
    const height = width;
    for (let i = 0; i < rows * rows; i++) {
        const square = document.createElement("div");
        square.classList.add("grid-element");
        square.setAttribute("style", `width: ${width}px; height: ${height}px;`);
        container.appendChild(square);
    }
}

container.addEventListener("mouseover", e => {
    const target = e.target;
    if (target.classList.contains("grid-element")) {
        target.classList.add("hovered");
    }
});

button.addEventListener("click", () => {
    const size = parseInt(prompt("Number of squares per side (0-100):"));
    container.innerHTML = "";
    if (size && size > 0 && size <= 100) {
        createGrid(size);
    } else {
        createGrid(16);
    }
})

createGrid(16);