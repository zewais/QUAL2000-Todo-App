import { useState, useEffect } from "react";
import TasksContainer from "./TasksContainer";
import TaskForm from "./TaskForm";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5700";
const VERSION = import.meta.env.VITE_VERSION || "blue";

export default function TodoApp() {
  const [response, setResponse] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({
    title: "",
    description: "",
    completed: false,
  });

  useEffect(() => {
    handleTasks();
  }, [response, isCompleted]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks/`);
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    handleCreateTask();
  };

  const handleCreateTask = async () => {
    try {
      await axios.post(`${API_URL}/tasks/`, task).then((res) => {
        setResponse(res.data.message);
      });
      await setTask({
        title: "",
        description: "",
        completed: false,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`).then((res) => {
        setResponse(res.data.message);
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChangeCompleted = async (id) => {
    const task = tasks.find((task) => task._id === id);
    const updatedTask = { ...task, completed: !task.completed };
    try {
      await axios.put(`${API_URL}/tasks/${id}`, updatedTask).then((res) => {
        setIsCompleted(!isCompleted);
        setResponse(res.data.message);
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div>
        <h1 style={{ color: VERSION === "blue" ? "#3498db" : "#2ecc71" }}>
          Todo App - {VERSION.toUpperCase()} VERSION
        </h1>
      </div>
      <TaskForm
        task={task}
        handleChange={handleChange}
        handleOnSubmit={handleOnSubmit}
      />
      <TasksContainer
        tasks={tasks}
        handleDeleteTask={handleDeleteTask}
        handleChangeCompleted={handleChangeCompleted}
      />
    </div>
  );
}
