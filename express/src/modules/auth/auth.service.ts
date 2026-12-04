import bcrypt from "bcryptjs";
import { pool } from "../../db";
import  jwt, { type JwtPayload }  from "jsonwebtoken";
import config from "../../config";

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
// console.log(user.rows[0]);
  if (!user.rows[0].is_active) {
    // console.log('FUCKCU');
    throw new Error("Invalid Credentials, Inactive USER, Contact the admin");
  }
  delete user.rows[0].password                                  
   const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role
   }

   const accessToken = jwt.sign(jwtPayload, config.secret_token as string, {
    expiresIn: '1h'
   })

   const refreshToken = jwt.sign(jwtPayload, config.refresh_secret, {
    expiresIn: '20d'
   })

   return {accessToken, refreshToken, user: user.rows[0]}
};

const generateAccessToken = async(token: string) => {
  if(!token) {
    throw new Error('Unauthorized Access, while generating token')
  }
  const decode = jwt.verify(
    token,
    config.refresh_secret
  ) as JwtPayload
 
  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [decode.email]
  )

  if(user.rowCount === 0){
    throw new Error("User not found !!")
  }

  if(!user.rows[0].is_active){
    throw new Error("Forbidden")
  }

  const jwtPayload = {  
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role
  }

  const accessToken = jwt.sign(jwtPayload, config.secret_token, {
    expiresIn: '1h'
  })

  return {accessToken};
}


export const authService = {
  loginUserIntoDB,
  generateAccessToken,
};
