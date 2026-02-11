import React, { useState, useEffect } from "react";

const TaskForm = ({ onSubmit, taskToEdit, clearEdit }) => {
  const [task, setTask] = useState({ name: "", description: "" });

  // If editing, fill the form with existing task data
  useEffect(() => {
    if (taskToEdit) setTask(taskToEdit);
    else setTask({ name: "", description: "" });
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.name.trim() || !task.description.trim()) {
      alert("Both fields are required!");
      return;
    }
    onSubmit(task);
    setTask({ name: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-4">
      <input
        type="text"
        placeholder="Task Name"
        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-400 outline-none"
        value={task.name}
        onChange={(e) => setTask({ ...task, name: e.target.value })}
      />
      <textarea
        placeholder="Description"
        className="w-full p-2 border rounded focus:ring-2 focus:ring-indigo-400 outline-none"
        value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })}
      />
      <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition">
        {taskToEdit ? "Update Task" : "Add Task"}
      </button>
      {taskToEdit && (
        <button
          onClick={clearEdit}
          className="w-full text-gray-500 text-sm mt-1"
        >
          Cancel Edit
        </button>
      )}
    </form>
  );
};

export default TaskForm;
