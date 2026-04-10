import React from "react";

function GoalItem({ goal, onMarkDone, onDelete }) {
  return (
    <div className={`goal-item ${goal.done ? "done" : ""}`}>
      <span className="goal-text">{goal.text}</span>
      <button onClick={() => onMarkDone(goal.id)} className="mark-done-button">
        {goal.done ? "Undo" : "Mark as Done"}
      </button>
      <button onClick={() => onDelete(goal.id)} className="delete-button">
        Delete
      </button>
    </div>
  );
}

export default GoalItem;
