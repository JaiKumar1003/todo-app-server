import express from "express"
import { getTasks, addTask, editTask, removeTask } from "../controllers/taskControllers.js"

const router = express.Router()

router.get("/task", getTasks)
router.post("/task", addTask)
router.put("/task/:id", editTask)
router.delete("/task/:id", removeTask)

export default router
