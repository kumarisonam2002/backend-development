import express from "express"
import uploadRouter from './routes/uploadRoutes.js'
import dotenv from "dotenv"
const app=express()

dotenv.config()

app.use('/api/v1', uploadRouter)
app.use(cors({
    origin: '*',
    credentials: true
}))

app.use(express.json())

app.listen(5000, ()=>{
    console.log("Server Running on port 5000");
})