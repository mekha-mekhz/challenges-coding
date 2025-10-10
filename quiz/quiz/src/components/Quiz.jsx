import React, { useState } from "react";

const Quiz = () => {
  
  const question = {
    text: "What is the capital of France?",
    options: ["London", "Paris", "Berlin", "Madrid"],
    correct: "Paris",
  };

  const [selected, setSelected] = useState("");
  const [result, setResult] = useState("");

  const handleSelect = (option) => {
    setSelected(option);
    if (option === question.correct) {
      setResult("Correct!");
    } else {
      setResult("Wrong!");
    }
  };

  return (
    <div>
      <h1>Quiz</h1>
      <p>{question.text}</p>
      <ul>
        {question.options.map((option, idx) => (
          <li key={idx}>
            <button onClick={() => handleSelect(option)}>{option}</button>
          </li>
        ))}
      </ul>

      {selected && <p>{result}</p>}
    </div>
  );
};

export default Quiz;
