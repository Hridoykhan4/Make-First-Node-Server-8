import bcrypt from "bcryptjs";
import { pool } from "../../db";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  // Check if the user exist ---> Done
  // Check if the password match --> Done

  const { email, password } = payload;

  const user = await pool.query(
    `
            SELECT * FROM users WHERE email=$1
        `,
    [email],
  );

//   console.log(user);
  if (user.rowCount === 0) {
    throw new Error("Invalid Credentials");
  }

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
// console.log(matchPassword);
  if (!matchPassword) {
    throw new Error("Invalid Credentials");
  }

  if (!user.rows[0].is_Active) {
    // console.log('FUCKCU');
    throw new Error("Invalid Credentials, Inactive USER, Contact the admin");
  }

   

};

export const authService = {
  loginUserIntoDB,
};
