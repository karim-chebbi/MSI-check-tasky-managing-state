import React from "react";

/**
 * TaskItem Component
 * Displays task details and provides buttons for Edit, Delete, and Toggle.
 */
const TaskItem = ({ task, onDelete, onToggle, onEdit }) => {
  return (
    <div
      className={`group flex items-center justify-between p-4 rounded-lg border transition-all duration-300 ${
        task.completed
          ? "bg-gray-50 border-gray-200 opacity-75"
          : "bg-white border-indigo-100 shadow-sm hover:shadow-md"
      }`}
    >
      {/* Task Content Section */}
      <div
        className="flex-1 cursor-pointer"
        onClick={() => onEdit(task)}
        title="Click to edit task name or description"
      >
        <h3
          className={`font-bold text-lg transition-all ${
            task.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {task.name}
        </h3>
        <p
          className={`text-sm mt-1 ${
            task.completed ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {task.description}
        </p>
      </div>

      {/* Action Buttons Section */}
      <div className="flex items-center space-x-2 ml-4">
        {/* Toggle Completion Button */}
        <button
          onClick={() => onToggle(task.id)}
          className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
            task.completed
              ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
              : "bg-green-100 text-green-700 hover:bg-green-200"
          }`}
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
          aria-label="Delete Task"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
