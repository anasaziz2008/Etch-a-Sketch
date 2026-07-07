console.log("Hello, World!");


const main = document.querySelector("div");
main.style.display = "flex";
main.style.flexDirection = "column";
main.style.justifyContent = "center"
main.style.alignItems = "center"
const changeGridSize = document.createElement("button")
changeGridSize.textContent = "Change grid size";
const heading = document.createElement("h1");
heading.textContent = "Etch-a-Sketch";
heading.style.color = "#4b6b43"
heading.style.fontFamily = "sans-serif"
heading.style.fontSize = "40px"

main.appendChild(heading);
main.appendChild(changeGridSize)

const sketchPad = document.createElement("div")
main.appendChild(sketchPad)
sketchPad.style.border = "1px black solid"
sketchPad.style.width = "960px"
sketchPad.style.height = "960px"
sketchPad.style.marginTop = "40px"
sketchPad.style.display = "flex"
sketchPad.style.flexWrap = "wrap"


changeGridSize.addEventListener("click", () => {
    sketchPad.innerHTML = "";
    let getPrompt = +prompt("Enter grid size (max 100): ")
    if (getPrompt < 1 || getPrompt > 100) {
        alert("invalid grid size")
        defaultGridSize();
    } else {
        for (let i = 0; i < getPrompt; i++) {
            for (let j = 0; j < getPrompt; j++) {
                const box = document.createElement("div")
                sketchPad.appendChild(box)

                box.style.border = "1px black solid";
                box.style.width = `${960 / getPrompt}px`;
                box.style.height = `${960 / getPrompt}px`;
                box.style.boxSizing = "border-box"

                box.addEventListener("mouseenter", () => {
                    box.style.backgroundColor = randomColor();
                });

            }

        }
    }
})



function defaultGridSize() {
    for (let i = 0; i < 16; i++) {
        for (let j = 0; j < 16; j++) {
            const box = document.createElement("div")
            sketchPad.appendChild(box)

            box.style.border = "1px black solid";
            box.style.width = "60px"
            box.style.height = "60px"
            box.style.boxSizing = "border-box"

            box.addEventListener("mouseenter", () => {
                box.style.backgroundColor = randomColor();
            });

        }
    }
}

defaultGridSize();



function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}
