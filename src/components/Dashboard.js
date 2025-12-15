import React, { useState } from "react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updated = [...tasks];

    if (editIndex !== null) {
      updated[editIndex].title = text;
    } else {
      updated.push({ title: text, completed: false });
    }

    setTasks(updated);
    setText("");
    setEditIndex(null);
  };

  const handleEdit = (i) => {
    setText(tasks[i].title);
    setEditIndex(i);
  };

  const markCompleted = (i) => {
    const updated = [...tasks];
    updated[i].completed = true;
    setTasks(updated);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Task Manager Dashboard</h2>

      <form onSubmit={handleSubmit} className="mb-3 d-flex gap-2">
        <input
          className="form-control"
          placeholder="Enter task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn btn-primary">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="text-center">No tasks created</p>
      ) : (
        <ul className="list-group mt-3">
          {tasks.map((task, i) => (
            <li
              key={i}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{task.title}</span> 

              <div className="d-flex gap-2">
                <button
                  className={`btn btn-sm ${task.completed ? "btn-success" : "btn-primary"}`}
                  onClick={() => markCompleted(i)}
                  disabled={task.completed}
                >
                  {task.completed ? "Completed" : "Mark Completed"}
                </button>

                <button
                  className="btn btn-warning"
                  onClick={() => handleEdit(i)}
                  disabled={task.completed}
                >
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
