import React, { useRef, useState } from "react";

function QuestionCard({ question, nextQuestion }) {
  const button0 = useRef(null);
  const button1 = useRef(null);
  const button2 = useRef(null);
  const button3 = useRef(null);

  const [answered, setAnswered] = useState(false);

  const buttons = [button0, button1, button2, button3];

  function chooseAnswer(index) {
    if (answered) {
      return;
    }

    if (index === question.correct) {
      buttons[index].current.className = "answer correct";
    } else {
      buttons[index].current.className = "answer wrong";
      buttons[question.correct].current.className = "answer correct";
    }

    setAnswered(true);
  }

  function clearButtons() {
    button0.current.className = "answer";
    button1.current.className = "answer";
    button2.current.className = "answer";
    button3.current.className = "answer";
  }

  function handleNext() {
    clearButtons();
    setAnswered(false);
    nextQuestion();
  }

  return (
    <div className="page">
      <div className="box">
        <div className="question">
          <h2>{question.title}</h2>
        </div>

        <div className="answers">
          <button
            ref={button0}
            onClick={() => chooseAnswer(0)}
            className="answer">
            <b>A</b> {question.variants[0]}
          </button>
          <button
            ref={button1}
            onClick={() => chooseAnswer(1)}
            className="answer">
            <b>Б</b> {question.variants[1]}
          </button>
          <button
            ref={button2}
            onClick={() => chooseAnswer(2)}
            className="answer">
            <b>В</b> {question.variants[2]}
          </button>
          <button
            ref={button3}
            onClick={() => chooseAnswer(3)}
            className="answer">
            <b>Г</b> {question.variants[3]}
          </button>
        </div>
        <div className="choose">
          <p>Позначте відповідь:</p>
          <button onClick={() => chooseAnswer(0)} disabled={answered}>
            A
          </button>
          <button onClick={() => chooseAnswer(1)} disabled={answered}>
            Б
          </button>
          <button onClick={() => chooseAnswer(2)} disabled={answered}>
            В
          </button>
          <button onClick={() => chooseAnswer(3)} disabled={answered}>
            Г
          </button>
        </div>
        <button
          onClick={handleNext}
          disabled={!answered}
          className="main-button"
        >
          Наступне питання
        </button>
      </div>
    </div>
  );
}

export default QuestionCard;