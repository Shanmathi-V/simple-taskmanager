import axios from "axios";

const API_URL = "http://localhost:8080/tasks";

// GET all tasks
export const getTasks = () => axios.get(API_URL);

// POST new task
export const createTask = (task) => axios.post(API_URL, task);

// PUT update task
export const updateTask = (id, updatedTask) =>
  axios.put(`${API_URL}/${id}`, updatedTask);

// DELETE task
export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`);

// axios
//   .post("http://localhost:8080/tasks", { title: newTask })
//   .then((res) => console.log(res.data))
//   .catch((err) => console.error(err));
