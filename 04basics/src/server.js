import express from 'express'
import dotenv from 'dotenv'
import DbConnect from './config/connection.js'

import userRoutes from './routes/userRoutes.js'

const app=express()

dotenv.config();
app.use(express.json())

app.use(cors({
   origin : process.env.CORS_ORIGIN ,
   Credential:true
}))

DbConnect().then((conn) => {
    console.log(`MONGODB CONNECTED SUCCESSFULLY !!! DBHOST: ${conn.connection.host}`)
}).catch((err) => {
    console.error(err.message);
})

app.use("/api/users", userRoutes)


app.listen(process.env.PORT, ()=>{
    console.log("Server running on ", process.env.PORT)
})