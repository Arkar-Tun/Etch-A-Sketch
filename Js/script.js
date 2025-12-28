/** * Select the DOM elements: 
 * - container: The div where the grid will be generated.
 * - resetBtn: The button the user clicks to change grid size.
 */
const container = document.querySelector('#container');
const resetBtn = document.querySelector('#reset-btn');

/**
 * Function to create a grid of squares.
 * @param {number} squares - Number of squares per side.
 */
function createGrid(squares) {
    // Clear the existing grid content to prepare for the new grid
    container.innerHTML = ''; 
    
    // Calculate the percentage width for each square.
    // This ensures squares fit within the 500px container regardless of their count.
    const size = 100 / squares;

    // Loop to create the total number of squares (side * side)
    for (let i = 0; i < (squares * squares); i++) {
        const square = document.createElement('div');
        
        // Assign the styling class defined in CSS
        square.classList.add('grid-square');
        
        /** * Set dynamic flex values:
         * flex-grow: 1 (allow to fill space)
         * flex-shrink: 0 (prevent shrinking)
         * flex-basis: size% (the calculated width)
         */
        square.style.flex = `1 0 ${size}%`;
        
        // Add hover effect: Changes background to black when mouse enters the square
        square.addEventListener('mouseenter', () => {
            square.style.backgroundColor = 'black'; 
        });
        
        // Add the square to the container
        container.appendChild(square);
    }
}

/**
 * Event Listener for the Reset/Size Button:
 * Prompts user for a new size and validates the input.
 */
resetBtn.addEventListener('click', () => {
    // Open a popup for user input
    let userInput = prompt("Enter number of squares per side (Max 100):"); 
    
    // Convert string input to an integer
    let newSize = parseInt(userInput);
    
    // Validate: Ensure input is a number between 1 and 100
    if (newSize > 0 && newSize <= 100) {
        createGrid(newSize); // Generate the new grid
    } else {
        // Show error message for invalid input
        alert("Please enter a number between 1 and 100.");
    }
});

/** * Initialize the application:
 * Creates the default 16x16 grid on the initial page load.
 */
createGrid(16);