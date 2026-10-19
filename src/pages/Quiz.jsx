import NavBar from "../components/NavBar";
import { useState } from "react";
import fundo from "../assets/earth/fundo.png";

export default function Quiz() {
const questions = [
  {
    id: 1,
    question: "Which is the largest planet in the Solar System?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Jupiter",
  },
  {
    id: 2,
    question: "Which planet is closest to the Sun?",
    options: ["Mercury", "Earth", "Saturn", "Neptune"],
    answer: "Mercury",
  },
  {
    id: 3,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Uranus", "Jupiter"],
    answer: "Mars",
  },
  {
    id: 4,
    question: "Which planet is famous for its prominent rings?",
    options: ["Earth", "Neptune", "Saturn", "Mercury"],
    answer: "Saturn",
  },
  {
    id: 5,
    question: "Which planet is the hottest in the Solar System?",
    options: ["Mercury", "Venus", "Mars", "Jupiter"],
    answer: "Venus",
  },
  {
    id: 6,
    question: "Which planet is known to support life?",
    options: ["Venus", "Mars", "Earth", "Uranus"],
    answer: "Earth",
  },
  {
    id: 7,
    question: "Which planet is the farthest from the Sun?",
    options: ["Saturn", "Uranus", "Jupiter", "Neptune"],
    answer: "Neptune",
  },
  {
    id: 8,
    question: "Which planet rotates on its side?",
    options: ["Mars", "Uranus", "Venus", "Mercury"],
    answer: "Uranus",
  },
  {
    id: 9,
    question: "What is the name of Earth's natural satellite?",
    options: ["Europa", "Titan", "The Moon", "Phobos"],
    answer: "The Moon",
  },
  {
    id: 10,
    question: "Which planet has the Great Red Spot?",
    options: ["Jupiter", "Mars", "Saturn", "Neptune"],
    answer: "Jupiter",
  },
  {
    id: 11,
    question: "Which planet has the shortest year?",
    options: ["Earth", "Mercury", "Mars", "Venus"],
    answer: "Mercury",
  },
  {
    id: 12,
    question: "What is the Sun?",
    options: ["A planet", "A moon", "A star", "An asteroid"],
    answer: "A star",
  },
  {
    id: 13,
    question: "Which planet is often called Earth's twin because of its similar size?",
    options: ["Mars", "Venus", "Neptune", "Saturn"],
    answer: "Venus",
  },
  {
    id: 14,
    question: "What type of planet is Jupiter?",
    options: [
      "Terrestrial planet",
      "Ice giant",
      "Gas giant",
      "Dwarf planet",
    ],
    answer: "Gas giant",
  },
  {
    id: 15,
    question: "How many planets are in the Solar System?",
    options: ["7", "8", "9", "10"],
    answer: "8",
  },
];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [finished, setFinished] = useState(false);

  // Obtém a pergunta correspondente ao índice atual
  const question = questions[currentQuestion];

  function handleAnswer(option) {
    // Impede selecionar outra resposta à mesma pergunta
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    // Verifica se a resposta está correta
    if (option === question.answer) {
      setScore((previousScore) => previousScore + 1);
    }
  }

  function handleNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  }

  function handleRestart() {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setFinished(false);
  }

  return (
    <div className="min-h-screen">
      <NavBar />

      <section className="flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-24 text-black" style={{backgroundImage: `url(${fundo})`}}>
        <div className="cards flex min-h-125 w-full max-w-xl flex-col justify-between gap-4 rounded-lg border border-white/30 bg-white/20 p-5 text-center shadow-sm shadow-amber-100 backdrop-blur-sm sm:p-8 lg:p-12">

          <h1 className="m-2 text-3xl font-semibold sm:text-4xl">
            Quiz
          </h1>

          {!finished ? (
            <>
              <div className="flex items-center justify-between gap-3 text-sm sm:text-base">
                <p>
                  Question {currentQuestion + 1} of {questions.length}
                </p>
                <p>Score: {score}</p>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-white/40">
                <div
                  className="h-full rounded-full bg-violet-800 transition-all duration-300"
                  style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h2 className="rounded-lg p-4 text-lg font-medium sm:text-xl">
                {question.question}
              </h2>

              <div className="flex flex-col gap-3">
                {question.options.map((option, index) => {
                  const isCorrect = option === question.answer;
                  const isSelected = option === selectedAnswer;

                  let answerStyle =
                    "border-white/40 bg-white/20 hover:bg-amber-100/70";

                  if (selectedAnswer !== null && isCorrect) {
                    answerStyle = "border-green-600 bg-green-200/80";
                  } else if (isSelected && !isCorrect) {
                    answerStyle = "border-red-600 bg-red-200/80";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleAnswer(option)}
                      disabled={selectedAnswer !== null}
                      className={`rounded-lg border p-3 text-left transition-colors duration-200 disabled:cursor-default ${answerStyle}`}
                    >
                      <span className="mr-3 font-semibold">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="mt-2">
                  <p className="mb-3 font-medium">
                    {selectedAnswer === question.answer
                      ? "Correct answer!"
                      : `Incorrect. The correct answer is ${question.answer}.`}
                  </p>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full rounded-lg bg-violet-800 p-3 text-white transition hover:bg-violet-900"
                  >
                    {currentQuestion === questions.length - 1
                      ? "See Results"
                      : "Next Question →"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-5">
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Quiz Completed!
              </h2>

              <p className="text-xl">
                Your score: {score} / {questions.length}
              </p>

              <p>
                {Math.round((score / questions.length) * 100)}% correct answers
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="rounded-lg bg-violet-800 px-8 py-3 text-white transition hover:bg-violet-900"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
