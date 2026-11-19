import path from "path";
import fs from 'fs'
import type { IProduct } from "../types/product";
const filePath = path.join(process.cwd(), "./src/database/db.json")

export const productService = () => {
  // Amra currently kon module e asi dekhar jnne
//   console.log(process.cwd());
  // D:\Hridoy_Level_2\NodeJS-Milestone 2\Make_First_Server_Node_8
//   console.log(filePath);
  // D:\Hridoy_Level_2\NodeJS-Milestone 2\Make_First_Server_Node_8\src\database\db.json

    // path khuje pailam ekhn file read korte hbe
    // readFileSync amader nodejs er j file system ase ei directory khuje oi file Ta k read korbe
    
    // amader j file ta read korche she shob data read korar por o amaderk buffer hishebe return kortase, so toString()

    // readFileSync, file read korbe, kono async kaj nai, so amra sync korechi
    const result = fs.readFileSync(filePath, 'utf8')
    // console.log(result);    


    // Duibar stringify hoye jacche!
  return JSON.parse(result);
}

export const createProduct = (payload: IProduct[]) => {
    fs.writeFileSync(filePath, JSON.stringify(payload))
}