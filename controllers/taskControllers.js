import { getAllTasks, createTask, updateTask, deleteTask} from "../models/taskModels.js";

export const getTasks = async (req, res) => {
    try {
        const tasks = await getAllTasks()

        res.status(200).json(tasks)
    } catch(error) {
        res.status(500).json({errorMessage: error.message})
    }
}

export const addTask = async (req, res) => {
    try {
        const {task} = req.body
        const result = await createTask(task)
        
        res.status(201).json({
            message: "Task Created",
            insertId: result.insertId
        })
    } catch(error) {
        res.status(500).json({errorMessage: error.message})
    }
}

export const editTask = async (req, res) => {
    try {
        const {id} = req.params
        const {task} = req.body
        const result = await updateTask(id, task)
        
        res.json({
            message: "Task Updated"
        })
    } catch(error) {
        res.status(500).json({errorMessage: error.message})
    }
}

export const removeTask = async (req, res) => {
    try {
        const {id} = req.params
        const result = await deleteTask(id)
        
        res.json({
            message: "Task Deleted"
        })
    } catch(error) {
        res.status(500).json({errorMessage: error.message})
    }
}