import bcrypt from "bcrypt"
import pool from "../config/db.js"

export const registerUser = async (name, email, password) => {

    const hashPassword = await bcrypt.hash(password, 10)
    console.log(hashPassword)

    const [result] = await pool.query("insert into user (name, email, password) values (?,?,?)", [name, email, hashPassword])
    console.log(result)
    return result

}

export const loginUser = async (email, password) => {

    const [result] = await pool.query("select * from user where email = ?", [email])

    const user = result[0]
    console.log(user)


    const isMatch = await bcrypt.compare(password, user.password)
    console.log(isMatch)

    return isMatch


}
