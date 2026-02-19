import express from "express"
import taskRoutes from "./routes/taskRoutes.js"
import authRoutes from './routes/authRoutes.js'
import cors from "cors"



const app = express()

app.listen(3000, () => {
    console.log("Server is Listening")
})

app.use(cors())

app.use(express.json())

app.use("/api", taskRoutes)

app.use("/api", authRoutes)

