//Task 9

import React from "react";


const TaskItem = ({ task, onEdit, onDelete }) => {
  return (
    <div>
      <h4>{task.title}</h4>
      <p>{task.desc}</p>
      <button onClick={() => onEdit(task)}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
};

export default React.memo(TaskItem);
