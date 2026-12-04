import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
import cors from 'cors'
import cookieParser from 'cookie-parser'
// import logger from "./middleware/logger";
const app: Application = express();
// import fs from 'fs'

const corsOptions = {  
  // jehetu nextjs chole 3000 e
  origin: ['http://localhost:3000'],
  optionsSuccessStatus: 200
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// app.use(logger)
// Niye gelam middleware folder e
// ei middleware kore amra proti request k logger.txt file er moddhe append kore dicchi
// app.use((req, res, next) => {
//   const log = `\nMethod : ${req.method} | URL : ${req.url} | Time : ${Date.now()}\n`
//   fs.appendFile('logger.txt', log, err => {
//     console.log(err);
//   })
//   next()
// })

app.use("/api/v1/users", userRoute);
app.use('/api/v1/profiles', profileRoute)
app.use('/api/v1/auth', authRoute)


app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});

// Global error Handling Middleware
app.use(globalErrorHandler);

// Pool ekTa class

// amader database k initialize kora
// const initDB = async () => {
//   try {
//     //  CREATE TABLE,

//     /* users table nilam, ekta block er moddhe attribuite gula thakbe
//         SERIAL AUTO INCREMENT
//         unique bhabe khuje anbo id diye so primary
//         email is mandatory
//         jokhon amader server run ho
//         be, tokhon database ta connect hobe & ekTa table create kore felbe

//         users table create koro jodi eta amader database e na thake
//         email UNIQUE, constraints
//         */
//     await pool.query(`
//                 CREATE TABLE IF NOT EXISTS users(
//                  id SERIAL PRIMARY KEY,
//                  name VARCHAR(255),
//                  email VARCHAR(255) UNIQUE NOT NULL,
//                  password VARCHAR(255) NOT NULL,
//                  age INT,
//                  is_Active BOOLEAN DEFAULT true,

//                  created_at TIMESTAMP DEFAULT NOW(),
//                  updated_at TIMESTAMP DEFAULT NOW()
//                 )
//             `);

//     console.log("Database connected");
//   } catch (err) {
//     console.log(err);
//   }
// };

// initDB();

// console.log(pool);


// app.post("/api/v1/users", async (req: Request, res: Response) => {
//   /*
//      backtick use korte hbe
//     https://www.w3schools.com/postgresql/postgresql_insert_into.php
//     INSERT INTO cars (brand, model, year)
// VALUES ('Ford', 'Mustang', 1964);
// dynamic
//  RETURNING * database amake ki dicche eTa dekhte hbe, database theke kichu pete chai
//     */

//   try {
//     const { name, email, password, age } = req.body;

//     const result = await pool.query(
//       `
//           INSERT INTO users (name, email, password, age) VALUES ($1,$2, $3, $4) RETURNING *
//           `,
//       [name, email, password, age],
//     );

//     res.status(200).json({
//       success: true,
//       message: "User created!",
//       data: result.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err?.message,
//       error: err,
//     });
//   }
// });

// Get ALl data SELECT * FROM users

// Get a single user =>
// app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     // console.log(id);
//     const result = await pool.query(
//       `
//                 SELECT * From users WHERE id=$1
//             `,
//       [id],
//     );
//     // console.log(result);
//     if (result.rowCount === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found!",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: `User - ${id} retrieved`,
//       data: result.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       success: false,
//       message: err?.message,
//       error: err,
//     });
//   }
// });

// Update a single user =>
// app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { name, password, age, is_Active } = req.body;

//     // amra jodi name k update korte na chai I mean aggertai thakbe tokhon COALESCE use korbo, so previous tae thakbe, undefined ashbe .
//     //   coalesce, jodi amader attribute (name/ age) undefined / null ashe tobe aager data e rekhe dibe, coalesce na dile jodi amader client theke null / undefined jay taile oi field Ta undefined / null kore dibe.

//     /* Update korar por response Ta amder dekhte hbe so RETURNING * */
//     const result = await pool.query(
//       `
//               UPDATE users
//               SET
//               name= COALESCE($1, name),
//               password= COALESCE($2, password),
//               age= COALESCE($3, age),
//               is_Active= COALESCE($4, is_Active),
//               updated_at= NOW()
//               where id=$5 RETURNING *
//               `,
//       [name ?? null, password ?? null, age ?? null, is_Active ?? null, id],
//     );

//     if (result.rowCount === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found!!",
//       });
//     }
//     res.status(200).json({
//       success: true,
//       message: "User updated successfully!",
//       data: result.rows[0],
//     });
//   } catch (error: any) {
//     res.status(500).json({
//       success: false,
//       message: error?.message,
//       error: error,
//     });
//   }
// });

// Delete a user


export default app;
