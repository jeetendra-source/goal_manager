import React, { useState } from "react";

function AddGoal({ onAddGoal }) {
  const [goalText, setGoalText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (goalText.trim()) {
      onAddGoal(goalText);
      setGoalText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-goal">
      <input
        type="text"
        value={goalText}
        onChange={(e) => setGoalText(e.target.value)}
        placeholder="Enter a new goal"
        className="goal-input"
      />
      <button type="submit" className="add-button">
        Add Goal
      </button>
    </form>
  );
}

export default AddGoal;
