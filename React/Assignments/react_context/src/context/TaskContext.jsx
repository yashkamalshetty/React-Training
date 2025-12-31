//Task 1, Task 2, Task 9

import { useState, useCallback } from "react";
import { createContext } from "react";

export const TaskContext = createContext();

const TaskProvider= ({children})=>{
    const[tasks, setTasks]=useState([]);
    const [nextId, setNextId] = useState(1);

    const addTask = useCallback((task) => {
    const newTask = { ...task, id: nextId };
    setTasks((prev) => [...prev, newTask]);
    setNextId((id) => id + 1);
    }, [nextId]);

    const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    }, []);

    const updateTask = useCallback((updatedTask) => {
    setTasks((prev) =>
        prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    }, []);


    return(
        <TaskContext.Provider value={{tasks, addTask, deleteTask, updateTask}}>
            {children}
        </TaskContext.Provider>
    )
}
export default TaskProvider;