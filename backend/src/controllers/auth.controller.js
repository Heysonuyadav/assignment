import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";


dotenv.config(); 

export async function registerUser(req,res){
    const {username,password} = req.body;


    const existUser = await userModel.findOne({username: username });

    if(existUser){
        return res.status(400).json({message: "User already exists"});
    }

    const hash = await bcrypt.hash(password, 10);

   const user = await userModel.create({
    username: username,
    password: hash
   })

   return res.status(201).json({
    message: "User created successfully",
     user:{
        id: user._id,
        username: user.username
     }});
}

export async function loginUser(req, res) {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username })
    if (!user) {
        return res.status(400).json({
            message: "Invalid username or password"

        })
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password)
    if (!isPasswordCorrect) {
        return res.status(400).json({
            message: "Inavlid username or password"
        })
    }
    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET_KEY)

    res.cookie("token", token)


    return res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username
        },
        token
    })
}