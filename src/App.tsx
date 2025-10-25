import React, { useEffect, useState } from "react";
import { TaskItem } from "./types";
import { getTasks, createTask, updateTask, deleteTask } from "./api";

const App: React.FC = () => {
    const [tasks, setTasks] = useState<TaskItem[]>([]);
    const [newTask, setNewTask] = useState("");
    const [filter, setFilter] = useState<"All" | "Completed" | "Active">("All");

    // Fetch tasks
    const fetchTasks = async () => {
        try {
            const res = await getTasks();
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add task
    const handleAddTask = async () => {
        if (!newTask.trim()) return;
        try {
            const res = await createTask({ description: newTask, isCompleted: false });
            setTasks([...tasks, res.data]);
            setNewTask("");
        } catch (err) {
            console.error(err);
        }
    };

    // Toggle task completion
    const handleToggle = async (task: TaskItem) => {
        try {
            const updated = { ...task, isCompleted: !task.isCompleted };
            await updateTask(updated);
            setTasks(tasks.map(t => (t.id === task.id ? updated : t)));
        } catch (err) {
            console.error(err);
        }
    };

    // Delete task
    const handleDelete = async (id: string) => {
        try {
            await deleteTask(id);
            setTasks(tasks.filter(t => t.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    // Filter tasks
    const filteredTasks = tasks.filter(task => {
        if (filter === "Completed") return task.isCompleted;
        if (filter === "Active") return !task.isCompleted;
        return true;
    });

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #74ABE2, #5563DE)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "2rem",
            }}
        >
            <div
                style={{
                    background: "white",
                    borderRadius: "16px",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                    padding: "2rem",
                    width: "100%",
                    maxWidth: "500px",
                    transition: "0.3s",
                }}
            >
                <h1 style={{ textAlign: "center", color: "#333", marginBottom: "1.5rem" }}>
                    Task Manager ✅
                </h1>

                {/* Add Task */}
                <div
                    style={{
                        display: "flex",
                        marginBottom: "1.5rem",
                        gap: "0.5rem",
                    }}
                >
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="Add a new task..."
                        style={{
                            flex: 1,
                            padding: "0.75rem",
                            borderRadius: "8px",
                            border: "1px solid #ccc",
                            outline: "none",
                            fontSize: "1rem",
                        }}
                    />
                    <button
                        onClick={handleAddTask}
                        style={{
                            background: "#5563DE",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            padding: "0.75rem 1rem",
                            cursor: "pointer",
                            fontWeight: 600,
                            transition: "0.3s",
                        }}
                        onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#3945b6")
                        }
                        onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "#5563DE")
                        }
                    >
                        Add
                    </button>
                </div>

                {/* Filter Buttons */}
                <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                    {(["All", "Active", "Completed"] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                margin: "0 0.5rem",
                                padding: "0.4rem 0.9rem",
                                borderRadius: "8px",
                                border: "none",
                                background:
                                    filter === f ? "#5563DE" : "rgba(85,99,222,0.2)",
                                color: filter === f ? "white" : "#333",
                                cursor: "pointer",
                                fontWeight: 600,
                                transition: "0.3s",
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Task List */}
                <ul style={{ listStyle: "none", padding: 0 }}>
                    {filteredTasks.map((task) => (
                        <li
                            key={task.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "0.75rem",
                                marginBottom: "0.75rem",
                                background: "#f8f8ff",
                                borderRadius: "8px",
                                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                                transition: "0.3s",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.75rem",
                                    flex: 1,
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={task.isCompleted}
                                    onChange={() => handleToggle(task)}
                                />
                                <span
                                    style={{
                                        textDecoration: task.isCompleted
                                            ? "line-through"
                                            : "none",
                                        color: task.isCompleted ? "#888" : "#333",
                                        fontSize: "1rem",
                                    }}
                                >
                                    {task.description}
                                </span>
                            </div>
                            <button
                                onClick={() => handleDelete(task.id)}
                                style={{
                                    background: "#ff4d4d",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "6px",
                                    padding: "0.4rem 0.7rem",
                                    cursor: "pointer",
                                    transition: "0.3s",
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.background = "#d93030")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.background = "#ff4d4d")
                                }
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>

                {filteredTasks.length === 0 && (
                    <p style={{ textAlign: "center", color: "#888" }}>
                        No tasks found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default App;
