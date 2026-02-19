import express from "express"
import { addUser, getUser } from "../controllers/authController.js"

const router = express.Router()

router.get("/user", getUser)
router.post("/user", addUser)

export default router
