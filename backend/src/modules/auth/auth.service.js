import User from "./user.model.js"
import bcrypt, { hash } from "bcrypt"
import jwt from "jsonwebtoken"
import { token } from "morgan"

export const registerUser =async(data)=> {
  const exists =await User.findOne({email:data.email})

  if (exists) {
    throw Object.assign(new Error("Email already registered"),{
        statusCode:409
    })
  }
  const hashed = await bcrypt.hash(data.password,10)
  const user= await User.create({
    ...data,
    password:hashed

    
  })
   return {user: user.toObject(), token :signToken(user._id)}
}
 
  
export const LoginUserService = async ({ email, password }) => {

    const loginuser = await User.findOne({ email }).select("+password");

    if (!loginuser || !(await bcrypt.compare(password, loginuser.password))) {
        throw Object.assign(new Error("Invalid email or password"), {
            statusCode: 401
        });
    }

    console.log(loginuser);

    loginuser.password = undefined;

    return {
        loginuser, token: signToken(loginuser._id)
    };
};

    
  }
    
  
  const signToken = id =>{
    return jwt.sign({id},process.env.JWT_SECRET,{
      expiresIn:process.env.JWT_EXPIRED || "7d"
    })
  }

