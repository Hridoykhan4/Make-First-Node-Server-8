import dotenv from "dotenv";
import path from "path";
// dotenv k .env file er path bole dite hbe, amader .env k amra only index.ts e use korte parbo

/* 

◇ injected env (1) from .env
Server is successfully running 5000

*/
dotenv.config({ path: path.resolve(process.cwd(), ".env") });
const config = {
  port: Number(process.env.PORT),
};

export default config;
