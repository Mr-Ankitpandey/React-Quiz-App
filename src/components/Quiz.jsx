import React, { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const Quiz = ({
  setScore,
  setIsOver,
  difficulty,
  category,
  amount,
  isLoading,
  setIsLoading,
}) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState([]);
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const response = await axios.get(
          `https://opentdb.com/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=multiple`
        );

        setQuestions(response.data.results);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
        setIsLoading(false);
      }
    };

    fetchData();
  }, [amount, category, difficulty]);

  useEffect(() => {
    if (questions.length === 0) return;

    const currentQuestion = questions[currentIndex];

    const allOptions = [
      currentQuestion.correct_answer,
      ...currentQuestion.incorrect_answers,
    ]
      // for random shuffling of options
      .map((value) => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);

    setAnswer(currentQuestion.correct_answer);
    setOptions(allOptions);
  }, [questions, currentIndex]);

  const handleClick = (option) => {
    if (option === answer) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsOver(true);
    }
  };

  return (
    <>
      {isLoading ? (
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-5 bg-gray-700 text-xl">
        <span className=" shadow-sm loading loading-spinner text-info mr-2"></span>
        Loading...</div>
      </div>
      ) : (
      <div className="card bg-base-100 w-96 shadow-sm">
        <div className="mb-2">
          Question :{currentIndex + 1}/{questions.length}
        </div>
        <div role="alert" className="alert alert-success">
          <span
            dangerouslySetInnerHTML={{
              __html: questions[currentIndex]?.question,
            }}
          />
        </div>

        <div className="flex flex-col mt-3 gap-2">
          {options.map((option, index) => (
            <button
              key={index}
              className="btn btn-active btn-accent hover:bg-fuchsia-600"
              onClick={() => handleClick(option)}
              dangerouslySetInnerHTML={{ __html: option }}
            />
          ))}
        </div>
      </div>
      )}
    </>
  
  );
};

export default Quiz;
