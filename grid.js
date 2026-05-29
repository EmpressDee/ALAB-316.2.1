// //1 - 100 Grid

// // 1. Select the #grid-container
// // element from the DOM and store it in a variable.

// const grid = document.getElementById("grid-container");

// // 2.   Write a loop that executes exactly
// // 100 times (iterating from 1 to 100).
// // 3. Inside the loop, dynamically create
// // a new <div> element for each iteration.
// // 4. Add the CSS class box to each newly created <div>
// // 5. Set the text inside the box to display its
// // corresponding number (1 through 100).
// // 6. Append each finished box into the #grid-container.

// // use the documentFragment to make this
// // DOM manipulation more efficient

// const fragment = document.createDocumentFragment();

// for (let i = 1; i <= 100; i++) {
//   const div = document.createElement("div");
//   div.classList.add("box");
//   div.textContent = i;
//   // odd/even background colors
//   if (i % 2 === 0) {
//     div.style.backgroundColor = "#A3FFA3"; // even
//   } else {
//     div.style.backgroundColor = "#FFD6A3"; // odd
//   }
//   grid.appendChild(div);
// }

// // if ( i%2 === 0) {
// //   div.style.backgroundColor =  #A3FFA3;

// // } else { div.style.backgrounColor = #FFD6A3;}

const grid = document.getElementById("grid-container");

for (let i = 1; i <= 100; i++) {
  const div = document.createElement("div");

  div.classList.add("box");
  div.textContent = i;

  if (i % 2 === 0) {
    div.style.backgroundColor = "#A3FFA3";
  } else {
    div.style.backgroundColor = "#FFD6A3";
  }

  grid.appendChild(div);
}

function startGame() {

  const answer = Math.floor(Math.random() * 100) + 1;

  let chance = 10;

  while (chance > 0) {

    const guessn = Number(
      prompt("Guess a number between 1 and 100")
    );

    if (guessn === answer) {
      alert("You Won!");
      break;
    }

    else if (guessn < answer) {
      alert("Number is too Low");
    }

    else {
      alert("Number is too High");
    }

    chance--;
  }

  if (chance === 0) {
    alert(`You Lose! The number was ${answer}`);
  }
}

startGame();

document.addEventListener("click",() =>{
    setTimeout(startGame,100);
})
//Message Irfan Walele, Isaias Ruiz, Michia-Gaye Padilla, Mikal El-Amin, Santhi Priya N


