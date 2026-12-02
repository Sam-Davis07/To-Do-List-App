
import { Router } from "express";

import {
    getTasks,
    addTask,
    updateTask,
    deleteTask
} from "../controllers/taskController";

import { verifyToken } from "../middleware/authMiddleware";

const router = Router();

router.use(verifyToken);

router.get("/",verifyToken, getTasks);
router.post("/",verifyToken, addTask);
router.put("/:id",verifyToken, updateTask);
router.delete("/:id",verifyToken, deleteTask);

export default router;
