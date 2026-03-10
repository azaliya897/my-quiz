import React, { useState } from "react";
import questions from "./question";
import "./App.css";

function App() {

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const handleAnswerClick = (option) => {

    setSelectedAnswer(option);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {

      const nextQuestion = currentQuestion + 1;

      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }

    }, 1000);

  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  return (

    <div className="container">

      <h1>Викторина</h1>

      {showResult ? (

        <div className="result">

          <h2>Ваш результат</h2>
          <p>{score} из {questions.length}</p>

          <button onClick={restartQuiz}>
            Пройти ещё раз
          </button>

        </div>

      ) : (

        <div className="quiz-box">

          <div className="question-number">
            Вопрос {currentQuestion + 1} из {questions.length}
          </div>

          <div className="question">
            {questions[currentQuestion].question}
          </div>

          <div className="answers">

            {questions[currentQuestion].options.map((option, index) => {

              let className = "answer-btn";

              if (selectedAnswer) {

                if (option === questions[currentQuestion].answer) {
                  className = "correct";
                }

                if (option === selectedAnswer && option !== questions[currentQuestion].answer) {
                  className = "wrong";
                }

              }

              return (
                <button
                  key={index}
                  className={className}
                  onClick={() => handleAnswerClick(option)}
                  disabled={selectedAnswer}
                >
                  {option}
                </button>
              );

            })}

          </div>

        </div>

      )}

    </div>

  );
}

export default App;
