import bcrypt from "bcryptjs";
import type { IUser } from "./user.interface";
import { pool } from "../../db";

const createUserIntoDB = async(payload: IUser) => {
    const {name, email, password, age} = payload

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
`
        INSERT INTO users_cbd (name, email, password, age) VALUES ($1, $2, $3, $4) RETURNING *
`,
        [name, email, hashedPassword, age]
    )
    delete result.rows[0].password;
    return result
}

export const userService = {
    createUserIntoDB
}