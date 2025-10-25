// src/api.ts
import axios from "axios";
import { TaskItem } from "./types";

const API_URL = "http://localhost:5180/api/tasks";

export const getTasks = () => axios.get<TaskItem[]>(API_URL);
export const createTask = (task: Omit<TaskItem, "id">) => axios.post<TaskItem>(API_URL, task);
export const updateTask = (task: TaskItem) => axios.put(`${API_URL}/${task.id}`, task);
export const deleteTask = (id: string) => axios.delete(`${API_URL}/${id}`);
