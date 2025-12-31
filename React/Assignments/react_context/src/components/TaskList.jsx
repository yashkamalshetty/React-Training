//Task 4, Task 5, Task 6

import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";
import './Item.css';

const TaskList = () => {
  const { tasks, deleteTask, updateTask } = useContext(TaskContext);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const startEdit = (task) => {
    setEditId(task.id);
    setEditTitle(task.title);
    setEditDesc(task.desc);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updateTask({ id: editId, title: editTitle, desc: editDesc });
    setEditId(null);
  };

  return (
    <div>
      <h3>Task List</h3>
      {tasks.length === 0 ? (
        <p>No Tasks Available</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id}>
            {editId === task.id ? (
              <form onSubmit={handleUpdate} className="edit">
                <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} required />
                <textarea value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
                <button type="submit">Update</button>
                <button type="button" onClick={() => setEditId(null)}>Cancel</button>
              </form>
            ) : (
                <div className="items">
                <TaskItem task={task} onEdit={startEdit} onDelete={deleteTask} />
                </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;
