import React, { useState } from "react";

const Todo = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const handleDelete = (id) => {
    const updated = tasks.filter((_, index) => index !== id);
    setTasks(updated);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Add your task here..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md text-lg D"
        />
      </div>

      <div className="mb-6">
        <button
          className="w-full bg-green-500 text-white py-2 px-4 rounded-md"
          onClick={handleSubmit}
        >
          Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <h3 className="text-red-500 text-center">No task added</h3>
      ) : (
        tasks.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-3 mb-2 bg-white rounded-md shadow-sm"
          >
            <h2 className="text-lg text-gray-800">{item}</h2>
            <button
              className="bg-red-500 text-white py-1 px-3 rounded-md "
              onClick={() => handleDelete(index)}
            >
              delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Todo;
