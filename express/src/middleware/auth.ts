import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";

const auth = (...roles: Role[]) => {
  /* 
        1. Check if the token exist
        2. verify token
        3. Check the user exist in database
        4. Is the user status exist in database
    
    */
  return async (req: Request, res: Response, next: NextFunction) => {
    try{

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
    
        // console.log(decode);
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
                message: 'User is blocked !! Forbidden!!'
            })
        }
    
        console.log(roles, user.rows[0].role);
        if(roles.length && !roles.includes(user.rows[0].role)) {
             return res.status(401).json({
               success: false,
               message: `Unauthorized access!!, You are ${user.rows[0].role} & trying to access ${roles.join(', ')} roles`,
             });
        }
    
        req.user = decode
        // console.log(req);
        // console.log('Hello from auth.ts', req.headers, roles);
        next();
      }
      catch(error) {
        next(error);
      }
    }
};

export default auth;
