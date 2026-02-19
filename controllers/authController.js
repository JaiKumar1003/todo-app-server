import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import { registerUser , loginUser} from "../models/authModels.js";

dotenv.config()

export const addUser = async (req, res) => {
    try {
        const {name, email, password} = req.body

        const result = await registerUser(name, email, password)

        res.status(201).json({message: "User Registered Successfully"})
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

export const getUser = async (req, res) => {
    try {
        const {email, password} = req.body

        const result = await loginUser(email, password)
        console.log(result)
        if (!result) {
            return res.status(400).json({message: "Invalid Credentials"})
        }

        const token = jwt.sign({id: result.id}, process.env.JWT_SECRET, {expiresIn: "1h"})

        res.status(200).json({message: "User Loged Successfully", token})
    } catch (error) {
        res.json({error: error.message})
    }
}