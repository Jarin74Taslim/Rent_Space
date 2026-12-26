import { asyneHebdler, LoginUserService } from "../../utils/asyncHendler";
import { registerUser } from "./auth.service.js";
export const register = asyneHebdler(async(req ,res)=> 
 res.status(201).json({
    success:true,
    data: await registerUser(req.body)
 })
) 

export const loginuser = asyneHebdler(async(req ,res)=> 
 res.status(200).json({
    success:true,
    data: await LoginUserService(req.body)
 })
) 