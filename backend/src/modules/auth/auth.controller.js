// 1. Import only the handler from utils (verify exact spelling in asyncHendler.js)
import { asyncHandler } from "../../utils/asyncHendler.js";

// 2. Import LoginUserService from your auth service file
import { LoginUserService } from "./auth.service.js"; 
export const register = asyncHandler(async(req ,res)=> 
 res.status(201).json({
    success:true,
    data: await registerUser(req.body)
 })
) 

export const loginuser = asyncHandler(async(req ,res)=> 
 res.status(200).json({
    success:true,
    data: await LoginUserService(req.body)
 })
) 