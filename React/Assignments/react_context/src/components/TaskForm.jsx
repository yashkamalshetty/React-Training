//Task 3

import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import './Form.css';

function TaskForm(){
    
    const { addTask } = useContext(TaskContext);
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();
    addTask({ title, desc });
    setTitle("");
    setDesc("");
  };

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <h2>Add Tasks</h2>
                <label>Title: </label>
                <input type="text" value={title} placeholder="Enter Title" required onChange={(e) => setTitle(e.target.value)}/>
                <br />
                <label>Description: </label>
                <input type="text" value={desc} placeholder="Enter Description" onChange={(e) => setDesc(e.target.value)}/>
                <br />
                 <button type="submit">Add Task</button>
            </form>

        </div>
    )
}

export default TaskForm;