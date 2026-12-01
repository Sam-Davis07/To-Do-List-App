import { Router } from "express";

import {
    getTasks,
    addTask,
    updateTask,
    deleteTask
} from "../controllers/taskController";

import {
    checkTask,
    checkStatus
} from "../middleware/taskMiddleware";

const router = Router();

router.get("/", getTasks);

router.post("/", checkTask, addTask);

router.put("/:id", checkStatus, updateTask);

router.delete("/:id", deleteTask);

export default router;