import express from "express"
import cors from "cors"
import "dotenv/config"
import ConnectDB from "./configs/db.js"
import userRouter from "./routes/userRoutes.js"
import resumeRouter from "./routes/resumeRoutes.js"
import aiRouter from "./routes/aiRoutes.js"

const app = express()

const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }))

app.get('/',(req,res)=>res.send("Server is live..."))
app.use('/api/users',userRouter)
app.use('/api/resumes',resumeRouter)
app.use('/api/ai',aiRouter)

ConnectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server listening on port ${PORT}`)
    })
}).catch((error)=>{
    console.error(`MongoDB connection failed: ${error.message}`)
    process.exitCode = 1
})
