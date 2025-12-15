import React, { useState } from "react";
import "./App.css";
import Quiz from "./components/Quiz";
import Score from "./components/Score";
import Select from "./components/Select";

function App() {
  const [isOver, setIsOver] = useState(false);
  const [score, setScore] = useState(0);
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState(5);
  const [start, setStart] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {!start ? (
        <Select
          difficulty={difficulty}
          amount={amount}
          category={category}
          setCategory={setCategory}
          setDifficulty={setDifficulty}
          setAmount={setAmount}
          setStart={setStart}
          setIsLoading={setIsLoading}
        />
      ) : isOver ? (
        <Score
          score={score}
          setStart={setStart}
          onRestart={() => {
            setStart(false);
            setIsOver(false);
            setScore(0);
          }}
        />
      ) : (
        <Quiz
          setScore={setScore}
          setIsOver={setIsOver}
          difficulty={difficulty}
          category={category}
          amount={amount}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
        />
      )}
    </>
  );
}

export default App;
