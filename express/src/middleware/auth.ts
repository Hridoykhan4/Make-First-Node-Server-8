import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";

const auth = (...roles: Role[]) => {
  /* 
        1. Check if the user exist
        2. 
    
    */
  return async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization;
    // console.log(token);
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access!!!",
      });
    }

    const decode = jwt.verify(
      token as string,
      config.secret_token,
    ) as JwtPayload;

    console.log(decode);

    const user = await pool.query(
             `
                Select * FROM users WHERE email=$1
            `,
      [decode.email],
    );

    if (user.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found!!",
      });
    }


    if(!user.rows[0].is_active) {
        return res.status(403).json({
            success: false,
            message: 'Forbidden!!'
        })
    }

    

    // console.log('Hello from auth.ts', req.headers, roles);
    next();
  };
};

export default auth;
