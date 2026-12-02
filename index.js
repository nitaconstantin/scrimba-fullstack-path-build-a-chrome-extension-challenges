// Exercise 1
// SETTING THE STAGE
const player = "Per"
const opponent = "Nick"
const game = "AmazingFighter"
let points = 0
let hasWon = false

// PLAYING THE GAME
points += 100
hasWon = true

// ANNOUNCING THE WINNER
if (hasWon) {
    // console.log(player + " got " + points + " points and won the " + game + " game!")
    console.log(`${player} got ${points} points and won the ${game} game`);
} else {
    // console.log("The winner is " + opponent + "! " + player + " lost the game")
    console.log(`The winner is ${opponent}! ${player} lost the game`);
}

// Go through all variables and decide if they should be let or const
// Change the console logs to use template strings instead of double quotes

// Exercise 2
let myCourses = ["Learn CSS Animations", "UI Design Fundamentals", "Intro to Clean Code"]

// Create a function that takes a single parameter, an array,
// and logs all the items of the array to the console.
// Call the function while passing in myCourses as an argument

function showItems(items){
    for(let i = 0; i < items.length; i++){
        console.log(items[i]);
    }
}

showItems(myCourses);

// Exercise 3
// Save a value to localStorage
// Delete your code and refresh the page
// Fetch your value from localStorage and log it out

// localStorage.setItem('myFirstLocaleStorage', 'Hi, this is my first localeStorage');
let getValue = localStorage.getItem('firstLocalStorage');
console.log(getValue);

// Exercise 4
let data = [
    {
        player: "Jane",
        score: 52
    }, 
    {
        player: "Mark",
        score: 41
    }
]

// Fetch the button from the DOM, store it in a variable
// Use addEventListener() to listen for button clicks
// Log Jane's score when the button is clicked (via data)
const btn = document.querySelector('button');
btn.addEventListener('click', function(){
    console.log(`${data[0].player} has ${data[0].score} points`);
})