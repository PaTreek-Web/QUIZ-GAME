// Here, we efine the array of objects, each object representing a quiz question

const quizQuestions = [
    {
        text: "1. What is the capital of France?",
        options: [" Paris", " London", " Berlin", " Rome"],
        correct: 0
    },
    {
        text: "2. Which planet is the largest in our solar system?",
        options: [" Earth", " Saturn", " Jupiter", " Uranus"],
        correct: 2
    },
    {
        text: "3. Who painted the Mona Lisa?",
        options: [" Leonardo da Vinci", " Michelangelo", " Raphael", " Caravaggio"],
        correct: 0
    },
    {
        text: "4. In what year did the great october socialist revolution take place?",
        options: [" 1917", " 1923", " 1914", " 1920"],
        correct: 0
    },
    {
        text: "5. What is the largest lake in the world?",
        options: [" Captain Sea", " Baikal", " Lake Superior", " Ontario"],
        correct: 1
    },
    {
        text: "6. Which planet in the solar system is known as the 'Red Planet'?",
        options: [" Venus", " Earth", " Mars", " Jupiter"],
        correct: 2
    },
    {
        text: "7. Who wrote the novel 'War and Peace'?",
        options: [" Anton Chekhov", " Fyodor Dostoevsky", " Leo Tolstoy", " Ivan Turgenev"],
        correct: 2
    },
     {
        text: "8. What is the capotal of Japan?",
        options: [" Beijing", " Tokyo", " Seoul", " Bangkok"],
        correct: 1
    },
     {
        text: "9. Which river is the longest in the world?",
        options: [" Amazon", " Mississippi", " Nile", " Yangtze"],
        correct: 2
    },
     {
        text: "10. For which of these disciplines Nobel Prize is awarded?",
        options: [" Physics, Chemistry", " Physiology", " Medicine", " All of the above"],
        correct: 3
    }
];

// Initializing the variables

let currentQuestion = 0;
let score = 0;

// Display the first question

displayQuestion();

// Function to display the current question

function displayQuestion() {
    const questionElement = document.querySelector(".question");
    const optionsElement = document.querySelector(".options");
    questionElement.textContent = quizQuestions[currentQuestion].text;
    optionsElement.innerHTML = "";
    quizQuestions[currentQuestion].options.forEach((option, index) => {
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "option";
        radio.value = index;
        const label = document.createElement("label");
        label.textContent = option;
        optionsElement.appendChild(radio);
        optionsElement.appendChild(label);
        optionsElement.appendChild(document.createElement("br"));
    });
}

// Function to check the answer and update the score

function checkAnswer() {
    const selectedAnswer = document.querySelector('input[name="option"]:checked');
    if (selectedAnswer === null) {
        alert("Please select an answer");
        return;
    }
    const correctAnswer = quizQuestions[currentQuestion].correct;
    if (parseInt(selectedAnswer.value) === correctAnswer) {
        score++;
        document.querySelector(".result").textContent = "Correct!";
        document.querySelector(".result").style.color = "green";
        document.querySelector(".result").classList.add("correct-popup");
 setTimeout(() => {
 document.querySelector(".result").classList.remove("correct-popup");
 }, 900);
    } else {
        document.querySelector(".result").textContent = `Sorry, that's incorrect. The correct answer was ${quizQuestions[currentQuestion].options[correctAnswer]}`;
        document.querySelector(".result").style.color = "red";
    }
    currentQuestion++;
    if (currentQuestion >= quizQuestions.length) {
        displayScore();
    } else {
        displayQuestion();
    }
}

// Function to display the final score
function displayScore() {
    document.querySelector(".question").textContent = "";
    document.querySelector(".options").innerHTML = "";
    document.querySelector(".result").textContent = `Quiz complete! Your final score is ${score} out of ${quizQuestions.length}`;
}

// Add event listener to the submit button
document.getElementById("submit").addEventListener("click", checkAnswer);

