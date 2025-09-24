let writable = false;

function generateSketchpad(num) {
    const sketchpadContainer = generateSketchpadContainer();

    // Generate the divs which represent the writable squares
    for (let i=0; i<(num*num); i++) {
        let newDiv = document.createElement("div");

        // Calculate the right number and subtract 2 for the borders on each side
        newDiv.style.width = String((800/num)-2) + "px";
        newDiv.style.height = String((800/num)-2) + "px";
        newDiv.style.border = "1px solid lightblue";

        // Add the listener to actually color the squares when hovered
        newDiv.addEventListener("mouseenter", () => {
            let currentColor = document.getElementById("writingColor").value;
            writable && (newDiv.style.backgroundColor = String(currentColor));
        })

        sketchpadContainer.appendChild(newDiv);
    }

    // Add listener to make a new grid
    newGrid();
}

function generateSketchpadContainer(){
    // Generate the initial container and the border
    const sketchpadContainer = document.querySelector(".container");
    sketchpadContainer.style.width = String(800) + "px";
    sketchpadContainer.style.height = String(800) + "px";
    sketchpadContainer.style.border = "3px solid black";
    
    // Disable the browser contextmenu to allow right-clicks in the container
    sketchpadContainer.addEventListener("contextmenu" , (e) => {
        e.preventDefault();
    })

    // Enable/disable writing mode with left/right click and border indicator
    sketchpadContainer.addEventListener("mousedown", (e) => {
        switch(e.button) {
            case 0:
                sketchpadContainer.style.border = "3px solid red";
                writable = true;
                break;
            case 2:
                sketchpadContainer.style.border = "3px solid black";
                writable = false;
                break;
            default:
                sketchpadContainer.style.border = "3px solid black";
                writable = false;
        }
    })
    return sketchpadContainer;
}

function newGrid() {
    // Generate 
    document.getElementById("btnNewGrid").addEventListener("click", () => {
        // Get new grid size from input field
        const newNum = Number(document.getElementById("gridSize").value);

        // Delete old grid
        const currentGrid = document.querySelector(".container");
        while (currentGrid.firstChild) {
            currentGrid.removeChild(currentGrid.firstChild);
        }

    // Generate new grid
    generateSketchpad(newNum);
});
}

generateSketchpad(50);