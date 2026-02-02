import { NextFunction, Request, Response } from "express";



export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  const expectedKey = process.env.API_KEY;

  if (!expectedKey) {

    return next();
  }

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const token = authHeader.substring("Bearer ".length);

  if (token !== expectedKey) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }

  next();
}