import { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

interface Task {
    id: string;
    title: string;
    status: string;
}

function Home() {

    const [tasks, setTasks] = useState<Task[]>([]);

    const fetchTasks = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/tasks"
            );

            setTasks(response.data);

        } catch (error) {
            console.log("Error fetching tasks", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const toggleStatus = async (id: string, currentStatus: string) => {

        const newStatus =
            currentStatus === "Completed"
                ? "Incomplete"
                : "Completed";

        try {
            await axios.put(
                `http://localhost:5000/api/tasks/${id}`,
                { status: newStatus }
            );

            fetchTasks();

        } catch (error) {
            console.log("Error updating task", error);
        }
    };

    const deleteTask = async (id: string) => {
        try {
            await axios.delete(
                `http://localhost:5000/api/tasks/${id}`
            );

            fetchTasks();

        } catch (error) {
            console.log("Error deleting task", error);
        }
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

                            <td className="task-name">
                                {task.title}
                            </td>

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
                                            ? "red-btn"
                                            : "green-btn"
                                    }`}
                                    onClick={() =>
                                        toggleStatus(task.id, task.status)
                                    }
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
