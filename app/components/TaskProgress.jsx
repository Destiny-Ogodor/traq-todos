"use client";

import { useState } from "react";

const TaskProgress = () => {
  const [progress, setProgress] = useState(70);

  return (
    <div>
      <div className="w-3xl px-6 py-6 bg-blue-950 rounded-2xl border border-blue-800">
        <label
          htmlFor="task-progress"
          className="block text-2xl font-medium text-grey-50 mb-1"
        >
          {progress < 100
            ? "You have 1 task to complete"
            : "You have completed all tasks"}
        </label>
        <p className=" font-light">No tasks completed yet. Keep going!</p>

        <progress
          id="task-progress"
          value={progress}
          max={100}
          className="w-full h-4 rounded bg-gray-700 [&::-webkit-progress-bar]:bg-gray-700 [&::-webkit-progress-value]:bg-rose-500 [&::-moz-progress-bar]:bg-rose-500"
        >
          {progress}%
        </progress>

        <span className="block mt-2 text-sm text-grey-50 font-medium">
          {progress}%
        </span>
      </div>
    </div>
  );
};

export default TaskProgress;
