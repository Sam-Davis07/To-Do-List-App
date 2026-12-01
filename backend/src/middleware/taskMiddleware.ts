import { Request, Response, NextFunction } from "express";

export const checkTask = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { title } = req.body;

    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({
            message: "Task name is required"
        });
    }

    next();
};

export const checkStatus = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { status } = req.body;

    if (status !== "Completed" && status !== "Incomplete") {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    next();
};