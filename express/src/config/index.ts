import dotenv from 'dotenv'
import path from 'node:path'

// dotenv.config({
//     path: path.join(process.cwd(), "env")
// })

dotenv.config({ path: path.resolve(process.cwd(), ".env") });


const config = {
  port: process.env.PORT,
  connection_string: process.env.DATABASE_URL as string,
  secret_token: process.env.Secret_Token as string,
  refresh_secret: process.env.Refresh_Token as string
};

export default config