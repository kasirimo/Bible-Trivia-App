// Check Git branch second for slideshow code

/*
 =====        =====
      Quiz App
 =====        =====
*/

// HTML Elements

const question = document.querySelector(".question-self"); // Display of the question
const answers = document.querySelectorAll(".answers-box"); // This is the container for the answers
const choices = document.querySelectorAll(".choices"); // Display for the answers
const correct = document.querySelectorAll(".correct"); // This is the correct button
const wrong = document.querySelectorAll(".wrong"); // This is the wrong button


// Questions

const questions = [
    {
        question: "Who built the ark?",
        answers: ["Moses","Noah","Abraham","David"],
        result: [false,true,false,false]
    },
    {
        question: "How many days and night did it rain during the flood?",
        answers: ["20","30","40","50"],
        result: [false,false,true,false]
    }
]

function displayFirst() {
    question.innerHTML = questions[0].question;

    for (let i = 0; i < answers.length; i++) {
        answers[i].innerHTML = questions[0].answers[i];
    }
}
displayFirst();

/*
==== This Code here marks the answer of the user and gives feedback if right or wrong

- We are going to need a function to wrap this code inside where it is called after the user presses on of the answers

*/


function getVal() {
    
    let isTrue = [];

    for (let i = 0; i < answers.length; i++) {

        const handleClick = () => {
            
    
            if (questions[0].result[i]) {
                alert("Your answer is correct");
                answers[i].style.borderColor = "green";
    
            } else {
                alert("Answer is incorrect");
                answers[i].style.borderColor = "red";
    
                for (let j = 0; j < answers.length; j++) {
                    if (questions[0].result[j]) {
                        answers[j].style.borderColor = "green";
                    }
                }
            }
    
            isTrue.push(i);
    
        };
    
    
        answers[i].addEventListener("click", handleClick);
    
    }

    if (isTrue.length > 0) {
        console.log(isTrue);
        answers[i].removeEventListener("click", handleClick);
    }

    console.log(isTrue);
    
}

getVal();