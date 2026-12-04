import type { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";


const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoDB(req.body);
    const {refreshToken} = result

    res.cookie('refreshToken', refreshToken, {
      secure: false,
      httpOnly: true, //prevent xss attack
      sameSite: "lax", // none, strict, lax --> CSRF,
      /* 
      none --> jekono domain e cookie set kore dibe
      strict --> specific website / domain theke  request ashse eTa bole dite hbe, onno gulate cookie set hbe na
      lax --> strict + none    
      
      */
      // maxAge: '20d', kotokkhn valid,                
      path: '/',
      domain: "localhost"
    })

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'User login successfully',
      data: result
    })

    // res.status(200).json({
    //   success: true,
    //   message: "User login successfully!",
    //   data: result,
    // });
  } catch (error: any) {

    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error?.message,
      error: error
    })
    // res.status(500).json({
    //   success: false,
    //   message: error?.message,
    //   error: error,
    // });
  }
};

const generateToken = async (req: Request, res: Response) => {
  try{
    // console.log(req.cookies);
    const result = await authService.generateAccessToken(
      req.cookies.refreshToken,
    );
  
    sendResponse(res, {
      success: true,
      message: "Access token generated successfully",
      statusCode: 200,
      data: result,
  
    })
  }
  catch(err: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: err.message,
      error: err
    })
  }

}

export const authController = {
  loginUser,
  generateToken,
};
