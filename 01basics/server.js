import express from 'express'
import mongoose from 'mongoose'
const app=express()
const PORT = 5000

app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/sonam').then((conn)=>{
    console.log(`MONGODB CONNECTED SUCCESSFULLY!!! DBHOST : ${conn.connection.host}`)
}).catch((err)=>{
    console.error('MONGODB FAILED', err.message);
})

const userSchema = new mongoose.Schema({
    name: String,
    email : String,
    password : String,
    age:Number,
    rollnumber:Number,
    course:String
}, {timestamps : true})

const User = mongoose.model('User', userSchema)

app.post('/register', async(req,res)=>{
    const {name,email,password,age,rollnumber,course} = req.body

    const user = await User.create({
        name,
        email,
        password,
        age,
        rollnumber,
        course

    })

    res.status(201).json({
        message:"User registered successfully",
        data:user
    })
})


app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`)
})

