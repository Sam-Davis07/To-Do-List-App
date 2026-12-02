import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface TokenData {
    userId: string;
}

export interface AuthRequest extends Request {
    userId?: string;
}

export const verifyToken = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        const token = authHeader.split(" ")[1];
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT SECRET is missing");
        }

        const decoded = jwt.verify(token, secret) as TokenData;

        req.userId = decoded.userId;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};
