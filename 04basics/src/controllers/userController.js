import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const registerUser = async(req,res)=>{
    try{
        const {name,email,password} = req.body;

        const user = await User.create({
            name,
            email,
            password
        })

        res.status(201).json({
            success:true,
            message:"User Registered Successfully",
            user
        })

    }catch(error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
