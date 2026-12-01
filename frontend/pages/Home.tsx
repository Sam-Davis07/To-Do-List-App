import { useState } from "react";
import "./Home.css";

function Home() {
    const [tasks, setTasks] = useState([
        { id: "1", name: "Complete Assignment", status: "Incomplete" },
        { id: "2", name: "Hello Jii", status: "Completed" },
        { id: "3", name: "Hello Worldddddd", status: "Incomplete" },
    ]);

    const toggleStatus = (id: string) => {
        const updatedTasks = tasks.map((task) => {
            if (task.id === id) {
                return {
                    ...task,
                    status: task.status === "Completed" 
                        ? "Incomplete" 
                        : "Completed",
                };
            }

            return task;
        });

        setTasks(updatedTasks);
    };

    const deleteTask = (id: string) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    return (
        <div className="task-details">
            <h2>Task Details</h2>
            <p className="task-subtitle">Manage your daily tasks</p>

            <table>
                <thead>
                    <tr>
                        <th>Task Name</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task) => (
                        <tr key={task.id}>
                            <td className="task-name">{task.name}</td>

                            <td>
                                <span
                                    className={`status ${
                                        task.status === "Completed"
                                            ? "completed"
                                            : "incomplete"
                                    }`}
                                >
                                    {task.status}
                                </span>
                            </td>

                            <td className="actions">
                                <button
                                    className={`toggle-btn ${
                                        task.status === "Completed"
                                            ? "green-btn"
                                            : "red-btn"
                                    }`}
                                    onClick={() => toggleStatus(task.id)}
                                >
                                    {task.status === "Completed"
                                        ? "Mark Incomplete"
                                        : "Mark Complete"}
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => deleteTask(task.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                    {tasks.length === 0 && (
                        <tr>
                            <td colSpan={3} className="empty-message">
                                No tasks available.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Home;