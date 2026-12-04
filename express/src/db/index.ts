import { Pool } from "pg";
import config from "../config";

export const pool = new Pool({
  connectionString: config.connection_string,
});

export const initDB = async () => {
  try {
    //  CREATE TABLE,

    /* users table nilam, ekta block er moddhe attribuite gula thakbe  
        SERIAL AUTO INCREMENT
        unique bhabe khuje anbo id diye so primary
        email is mandatory
        jokhon amader server run ho
        be, tokhon database ta connect hobe & ekTa table create kore felbe

        users table create koro jodi eta amader database e na thake
        email UNIQUE, constraints  
        */
    await pool.query(`
                CREATE TABLE IF NOT EXISTS users(
                 id SERIAL PRIMARY KEY,
                 name VARCHAR(255),
                 email VARCHAR(255) UNIQUE NOT NULL,
                 password VARCHAR(255) NOT NULL,
                 age INT,   
                 is_Active BOOLEAN DEFAULT true,
                 role VARCHAR(20) DEFAULT 'user',

                 created_at TIMESTAMP DEFAULT NOW(),
                 updated_at TIMESTAMP DEFAULT NOW()
                )
            `);

    await pool.query(`
    CREATE TABLE IF NOT EXISTS profile(
    id SERIAL PRIMARY KEY,
    user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,

    bio TEXT,
    address TEXT,
    phone VARCHAR(15),
    gender VARCHAR(15),

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `);

    // One to one relation, jehetu ekTa user er ekTa profile, reference hbe users table er id er shathe,  INT mane one to one relation,
    // ami jodi kono  user delete kori tar profile id tw theke jay, so ON DELETE CASCADE, so jokhon user delete hbe shathe related profile ta k delete kore dibe
    console.log("Database connected");
  } catch (err) {
    console.log(err);
  }
};
