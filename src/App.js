import React, { useState } from "react";
import "./App.css";
import QuestionCard from "./QuestionCard";

const questions = [
  {
    title: "Розпізнайте «земну адресу» України.",
    variants: [
      "У Північній півкулі, на схід від Гринвіцького меридіана, у Європі",
      "У Західній півкулі, у частині світу Євразія, на материку Європа",
      "На південь від екватора, у східній частині материка Євразія",
      "На захід від Гринвіцького меридіана, на заході Європи",
    ],
    correct: 0,
  },
  {
    title: "Яка столиця України?",
    variants: ["Львів", "Київ", "Одеса", "Харків"],
    correct: 1,
  },
  {
    title: "Яка найбільша річка України?",
    variants: ["Дністер", "Дніпро", "Дунай", "Південний Буг"],
    correct: 1,
  },
  {
    title: "У якій частині Європи розташована Україна?",
    variants: ["Північній", "Південній", "Східній", "Західній"],
    correct: 2,
  },
  {
    title: "Яке море омиває Україну на півдні?",
    variants: ["Балтійське", "Чорне", "Каспійське", "Північне"],
    correct: 1,
  },
];

function App() {
  const [number, setNumber] = useState(0);
  const [end, setEnd] = useState(false);

  function nextQuestion() {
    if (number === questions.length - 1) {
      setEnd(true);
    } else {
      setNumber(number + 1);
    }
  }

  function startAgain() {
    setNumber(0);
    setEnd(false);
  }

  if (end) {
    return (
      <div className="page">
        <div className="box end-box">
          <h1>Тест завершено</h1>
          <button onClick={startAgain} className="main-button">
            Почати знову
          </button>
        </div>
      </div>
    );
  }

  return (
    <QuestionCard
      question={questions[number]}
      nextQuestion={nextQuestion}
    />
  );
}

export default App;