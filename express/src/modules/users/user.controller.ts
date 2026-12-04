import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: "User created!",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err?.message,
      error: err,
    });
  }
};

const getAllUsers = async (req: Request, res: Response) => {
  // console.log(req.user);
  try {
    const result = await userService.getAllUsersFromDB();

    res.status(200).json({
      success: true,
      message: "Hurray!!! All users retrieved Successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      error: err,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    // console.log(id);
   
    const result = await userService.getSingleUserFromDB(id as string)


    // console.log(result);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: `User - ${id} retrieved`,
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err?.message,
      error: err,
    });
  }
};

const updateUser =
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
    //   const { name, password, age, is_Active } = req.body;

      // amra jodi name k update korte na chai I mean aggertai thakbe tokhon COALESCE use korbo, so previous tae thakbe, undefined ashbe .
      //   coalesce, jodi amader attribute (name/ age) undefined / null ashe tobe aager data e rekhe dibe, coalesce na dile jodi amader client theke null / undefined jay taile oi field Ta undefined / null kore dibe.

      /* Update korar por response Ta amder dekhte hbe so RETURNING * */
      const result = await userService.updateUserFromDB(req.body, id as string)

      if (result.rowCount === 0) {
        res.status(404).json({
          success: false,
          message: "User not found!!",
        });
      }
      res.status(200).json({
        success: true,
        message: "User updated successfully!",
        data: result.rows[0],
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error?.message,
        error: error,
      });
    }
  }

const deleteUser = 
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      

        const result = await userService.deleteUserFromDB(id as string)

      if (result.rowCount === 0) {
        res.status(404).json({
          success: false,
          message: "User not found!!",
        });
      }

      res.status(200).json({
        success: true,
        message: "User deleted successfully!",
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error?.message,
        error: error,
      });
    }
  }


export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser
};

/* app.get("/api/v1/users",);
 */
