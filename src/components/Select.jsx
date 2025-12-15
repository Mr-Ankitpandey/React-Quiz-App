import React from "react";

const Select = ({ difficulty, amount, category, setDifficulty, setCategory, setAmount, setStart, setIsLoading }) => {
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-center justify-center">
            Quiz Settings
          </h2>

          {/* Number of Questions */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Number of Questions</span>
            </label>
            <select
              className="select select-bordered"
                value={amount}
              onChange={(e) => setAmount(e.target.value)}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
              <option value="20">20</option>
            </select>
          </div>

          {/* Category */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Category</span>
            </label>
            <select
              className="select select-bordered"
               value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option disabled>
                Select category
              </option>
              <option value="9">General Knowledge</option>
              <option value="10">Entertainment: Books</option>
              <option value="11">Entertainment: Film</option>
              <option value="12">Entertainment: Music</option>
              <option value="17">Science & Nature</option>
              <option value="18">Science:Computers</option>
              <option value="19">Science:Mathematics</option>
              <option value="20">Mythology</option>
              <option value="21">Sports</option>
              <option value="22">Geography</option>
              <option value="23">History</option>
              <option value="24">Politics</option>
            </select>
          </div>

          {/* Difficulty */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Difficulty</span>
            </label>
            <select
              className="select select-bordered"
                value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option disabled>
                Select difficulty
              </option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          {/* Start Button */}
          <div className="card-actions justify-center mt-4">
            <button
              className="btn btn-primary w-full"
              onClick={() => (setStart(true) ,setIsLoading(true))}
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Select;
