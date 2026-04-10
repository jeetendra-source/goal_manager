import React, { useState } from "react";
import "./App.css";
import AddGoal from "./components/AddGoal";
import GoalList from "./components/GoalList";

function App() {
  const [goals, setGoals] = useState([]);

  const addGoal = (text) => {
    const newGoal = {
      id: Date.now(),
      text,
      done: false,
    };
    setGoals([...goals, newGoal]);
  };

  const markDone = (id) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, done: !goal.done } : goal,
      ),
    );
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  return (
    <div className="App">
      <h1>Goal Manager</h1>
      <AddGoal onAddGoal={addGoal} />
      <GoalList goals={goals} onMarkDone={markDone} onDelete={deleteGoal} />
    </div>
  );
}

export default App;
