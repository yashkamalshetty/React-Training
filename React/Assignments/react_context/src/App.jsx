import TaskProvider from "./context/TaskContext";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ThemeProvider, { ThemeContext } from "./context/ThemeContext"; 
import { useContext } from "react";
import './App.css';



function AppContent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const style = {
    backgroundColor: theme === "light" ? "#999" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    minHeight: "100vh",
  };

  return (
    <div style={style}>
      <div className="header">
        <h1>Task Manager App</h1>
        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
      <div>
        <TaskForm />
        <hr />
        <TaskList />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <AppContent />
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
