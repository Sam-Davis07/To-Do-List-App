import axios from "axios";

const API = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api/tasks`
});

export const getTasks = () => API.get("/");

export const addTask = (title: string) =>
    API.post("/", { title });

export const updateTask = (id: string, status: string) =>
    API.put(`/${id}`, { status });

export const deleteTask = (id: string) =>
    API.delete(`/${id}`);