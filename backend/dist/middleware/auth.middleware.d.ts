import { Request, Response, NextFunction } from "express";
import { RoleType } from "../types";
export declare const authorize: (roles: RoleType[]) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
