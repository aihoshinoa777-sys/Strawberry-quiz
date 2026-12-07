
const questions = [
    {
        question: "Apa ibu kota Indonesia?",
        answers: ["Bandung", "Jakarta", "Surabaya", "Semarang"],
        correct: 1
    },
    {
        question: "Planet yang dikenal sebagai Planet Merah adalah?",
        answers: ["Venus", "Jupiter", "Mars", "Saturnus"],
        correct: 2
    },
    {
        question: "Hewan terbesar di dunia adalah?",
        answers: ["Gajah", "Hiu", "Paus biru", "Jerapah"],
        correct: 2
    },
    {
        question: "Berapa hasil dari 12 x 5?",
        answers: ["50", "55", "60", "65"],
        correct: 2
    },
    {
        question: "Siapa pencipta lagu Indonesia Raya?",
        answers: ["Ismail Marzuki", "W.R. Supratman", "Ibu Sud", "C. Simanjuntak"],
        correct: 1
    },
    {
        question: "Apa nama samudra terbesar di dunia?",
        answers: ["Atlantik", "Hindia", "Arktik", "Pasifik"],
        correct: 3
    },
    {
        question: "Benua terbesar di dunia adalah?",
        answers: ["Afrika", "Asia", "Eropa", "Australia"],
        correct: 1
    },
    {
        question: "Apa lambang kimia untuk air?",
        answers: ["CO2", "O2", "H2O", "NaCl"],
        correct: 2
    },
    {
        question: "Hari Kemerdekaan Indonesia diperingati setiap tanggal?",
        answers: ["1 Juni", "17 Agustus", "10 November", "28 Oktober"],
        correct: 1
    },
    {
        question: "Alat untuk mengukur suhu disebut?",
        answers: ["Barometer", "Termometer", "Higrometer", "Speedometer"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let player = "";

function showName() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("nameScreen").classList.remove("hidden");
}

function startGame() {
    player = document.getElementById("playerName").value.trim();

    if (player === "") {
        alert("Silakan masukkan nama terlebih dahulu!");
        return;
    }

    document.getElementById("nameScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");

    document.getElementById("greeting").innerText =
        "Semangat mengerjakan, " + player + "!";

    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("questionNumber").innerText =
        "Soal " + (currentQuestion + 1) + " dari " + questions.length;

    document.getElementById("question").innerText = q.question;
    document.getElementById("feedback").innerText = "";
    document.getElementById("nextButton").classList.add("hidden");

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.innerText = answer;
        button.className = "answer-btn";
        button.onclick = () => checkAnswer(index);

        answersDiv.appendChild(button);
    });
}

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => button.disabled = true);

    if (selected === q.correct) {
        score += 10;
        document.getElementById("feedback").innerText =
            "Benar! Kamu mendapatkan 10 poin.";
    } else {
        document.getElementById("feedback").innerText =
            "Kurang tepat! Jawaban benar: " + q.answers[q.correct];
    }

    document.getElementById("score").innerText = "Skor: " + score;
    document.getElementById("nextButton").classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");

    document.getElementById("resultName").innerText =
        "Hebat, " + player + "!";

    document.getElementById("finalScore").innerText =
        score + " / 100";
}

function restartGame() {
    currentQuestion = 0;
    score = 0;
    player = "";

    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("welcome").classList.remove("hidden");

    document.getElementById("playerName").value = "";
    document.getElementById("score").innerText = "Skor: 0";
}
