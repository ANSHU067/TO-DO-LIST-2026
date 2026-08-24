// Select the input element from the HTML
const inp = document.querySelector("input");

// Select the button having class "addBtn"
// NOTE: Currently this variable is not being used
const btn = document.querySelector(".addBtn");

// Select the container where all Todo cards will be displayed
const mainContainer = document.querySelector(".mainContainer");

// Select the form
const form = document.querySelector("form");


// Array that will store all Todo objects
let todos = [];


// Runs whenever the form is submitted
form.addEventListener("submit", function (event) {

    // Prevent the form from refreshing/reloading the page
    event.preventDefault();

    // Create a new Todo object
    let todo = {
        // Get the value typed inside the input
        name: inp.value,
    };

    // Add the new Todo object to the todos array
    todos.push(todo);

    // Display all Todos on the webpage
    displayTodo();

    // Clear the input field after adding the Todo
    form.reset();
});


// Function to display all Todos
function displayTodo() {

    // Clear the container before displaying the updated list
    // This prevents duplicate Todo cards
    mainContainer.innerHTML = "";


    // Loop through every Todo in the todos array
    todos.forEach((todo, index) => {

        // Create a new div for the Todo card
        const mainDiv = document.createElement("div");

        // Add the "smallCard" CSS class to the div
        mainDiv.classList.add("smallCard");


        // Create a paragraph element
        const para = document.createElement("p");

        // Put the Todo's name inside the paragraph
        para.textContent = todo.name;


        // Create a Delete button
        const deleteBtn = document.createElement("button");

        // Set the text of the button
        deleteBtn.textContent = "Delete";

        // Add the "deleteTodo" CSS class
        deleteBtn.classList.add("deleteTodo");


        // Add the paragraph and Delete button
        // inside the Todo card
        mainDiv.append(para, deleteBtn);


        // Add the Todo card to the main container
        mainContainer.appendChild(mainDiv);


        // Add a click event to the Delete button
        deleteBtn.addEventListener("click", function () {

            // Delete the Todo using its index
            deleteTodo(index);
        });
    });
}


// Function used to delete a Todo
function deleteTodo(index) {

    // Remove 1 element starting from the given index
    todos.splice(index, 1);

    // Display the updated Todo list
    displayTodo();
}





// User types Todo
//        ↓
// Submit form
//        ↓
// Create Todo object
//        ↓
// Push object into todos[]
//        ↓
// displayTodo()
//        ↓
// Clear mainContainer
//        ↓
// Loop through todos[]
//        ↓
// Create <div>
//        ↓
// Create <p> + Delete button
//        ↓
// Add them to the div
//        ↓
// Add div to webpage


// Click Delete
//       ↓
// Get Todo's index
//       ↓
// deleteTodo(index)
//       ↓
// todos.splice(index, 1)
//       ↓
// displayTodo()
//       ↓
// Show updated list