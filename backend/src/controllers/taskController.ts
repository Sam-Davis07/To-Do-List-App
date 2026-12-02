import { Response } from "express";
import pool from "../db";
import { AuthRequest } from "../middleware/authMiddleware";


export const getTasks = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.userId;

        const result = await pool.query(
            "SELECT * FROM tasks WHERE user_id = $1 ORDER BY id ASC",
            [userId]
        );

        res.json(result.rows);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error fetching tasks"
        });
    }
};



export const addTask = async (req: AuthRequest, res: Response) => {
    try {
        const { title, status } = req.body;

        const userId = req.userId;

        const result = await pool.query(
            "INSERT INTO tasks (title, status, user_id) VALUES ($1, $2, $3) RETURNING *",
            [title.trim(), status, userId]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error adding task"
        });
    }
};


export const updateTask = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const userId = req.userId;

        const result = await pool.query(
            "UPDATE tasks SET status = $1 WHERE id = $2 AND user_id = $3 RETURNING *",
            [status, id, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error updating task"
        });
    }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const result = await pool.query(
            "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *",
            [id, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error deleting task"
        });
    }
};