
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddTask.css";

function AddTask() {

    const [title, setTitle] = useState("");
    const [status, setStatus] = useState("Incomplete");

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (title.trim() === "") {
            alert("Please enter a task name");
            return;
        }

        try {
            await axios.post("http://localhost:5000/api/tasks", {
                title: title,
                status: status
            });

            alert("Task added successfully!");
            navigate("/");

        } catch (error) {
            console.log(error);
            alert("Error adding task");
        }
    };

    return (
        <div className="add-task-container">

            <h2>Add New Task</h2>

            <form onSubmit={handleSubmit}>

                <label>Task Name</label>

                <input
                    type="text"
                    placeholder="Enter task name"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label>Status</label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Incomplete">Incomplete</option>
                    <option value="Completed">Completed</option>
                </select>

                <button type="submit">
                    Add Task
                </button>

            </form>

        </div>
    );
}

export default AddTask;
