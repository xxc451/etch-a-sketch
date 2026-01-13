const container = document.querySelector(".container");

function createGrid(rows) {
    const width = 1000 / rows;
    const height = width;
    for (let i = 0; i < rows * rows; i++) {
        const square = document.createElement("div");
        square.classList.add("grid-element");
        square.setAttribute("style", `width: ${width}px; height: ${height}px;`);
        container.appendChild(square);
    }
}

createGrid(16);