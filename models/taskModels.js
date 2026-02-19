import pool from "../config/db.js"

export const getAllTasks = async () => {
    const [rows] = await pool.query("Select * from task")
    console.log(rows)
    return rows
}

export const createTask = async (task) => {
    const [result] = await pool.query("insert into task (task) values (?)", [task])
    return result
}

export const updateTask = async (id, task) => {
    const [result] = await pool.query("update task set task=? where id=?", [task,id])
    return result
}

export const deleteTask = async (id) => {
    const [result] = await pool.query("delete from task where id=?", [id])
    return result
}