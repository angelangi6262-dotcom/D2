let questions = [];

let currentQuestionIndex = null;

const questionForm = document.getElementById("questionForm");

const questionList = document.getElementById("questionList");

const rightPane = document.getElementById("rightPane");


// ADD QUESTION

questionForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const subject = document.getElementById("subject").value;

    const question = document.getElementById("question").value;

    const newQuestion = {
        subject: subject,
        question: question,
        responses: []
    };

    questions.push(newQuestion);

    displayQuestions();

    questionForm.reset();
});


// DISPLAY QUESTIONS

function displayQuestions() {

    questionList.innerHTML = "";

    questions.forEach((q, index) => {

        const div = document.createElement("div");

        div.className = "question-box";

        div.innerHTML = `
            <h4>${q.subject}</h4>
            <p>${q.question}</p>
        `;

        div.addEventListener("click", function () {

            showQuestion(index);

        });

        questionList.appendChild(div);

    });

}


// SHOW QUESTION DETAILS

function showQuestion(index) {

    currentQuestionIndex = index;

    const q = questions[index];

    rightPane.innerHTML = `

        <h2>Question</h2>

        <div class="response-box">
            <h3>${q.subject}</h3>
            <p>${q.question}</p>
        </div>

        <button class="resolve-btn" onclick="resolveQuestion()">
            Resolve
        </button>

        <h3>Previous Answers</h3>

        <div id="responsesContainer">

            ${q.responses.map(r => `

                <div class="response-box">
                    <strong>${r.name}</strong>
                    <p>${r.comment}</p>
                </div>

            `).join("")}

        </div>

        <h3>Add Response</h3>

        <form id="responseForm">

            <div class="form-group">
                <label>Name</label>
                <input type="text" id="name" required>
            </div>

            <div class="form-group">
                <label>Comment</label>
                <textarea id="comment" required></textarea>
            </div>

            <button type="submit">Submit</button>

        </form>
    `;

    document
        .getElementById("responseForm")
        .addEventListener("submit", addResponse);
}


// ADD RESPONSE

function addResponse(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const comment = document.getElementById("comment").value;

    questions[currentQuestionIndex].responses.push({
        name: name,
        comment: comment
    });

    showQuestion(currentQuestionIndex);
}


// RESOLVE QUESTION

function resolveQuestion() {

    questions.splice(currentQuestionIndex, 1);

    displayQuestions();

    rightPane.innerHTML = `

        <h2>Welcome to Discussion App</h2>

        <p>Enter a subject and question to get started.</p>

        <br>

        <form id="questionForm">

            <div class="form-group">
                <label>Subject</label>
                <input type="text" id="subject" required>
            </div>

            <div class="form-group">
                <label>Question</label>
                <textarea id="question" required></textarea>
            </div>

            <button type="submit">Submit</button>

        </form>
    `;

    document
        .getElementById("questionForm")
        .addEventListener("submit", function (e) {

            e.preventDefault();

            const subject = document.getElementById("subject").value;

            const question = document.getElementById("question").value;

            const newQuestion = {
                subject: subject,
                question: question,
                responses: []
            };

            questions.push(newQuestion);

            displayQuestions();

            this.reset();

        });
}