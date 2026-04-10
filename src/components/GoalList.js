import React from "react";
import GoalItem from "./GoalItem";

function GoalList({ goals, onMarkDone, onDelete }) {
  return (
    <div className="goal-list">
      {goals.length === 0 ? (
        <p>No goals yet. Add one above!</p>
      ) : (
        goals.map((goal) => (
          <GoalItem
            key={goal.id}
            goal={goal}
            onMarkDone={onMarkDone}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}

export default GoalList;
