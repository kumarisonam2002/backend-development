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
    course:String,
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
        course,
        

    })

    res.status(201).json({
        message:"User registered successfully",
        data:user
    })
})


app.get('/getuser', async (req, res) => {
    const users = await User.findOne({name : "Sonam"})

    res.status(200).json({
        message : "All users fetched successfullly",
        data : users
    })
})

app.patch('/updatedata', async(req,res)=>{
    const{email, age}=req.body

    const users = await User.findOneAndUpdate(
        {email},
        {age},
        {new : true}
    )

    res.status(200).json({
        message:"Updated Successfully",
        data:users
    })
})

app.patch('/findupdate', async(req,res)=>{

    const {email, age} = req.body

    const updatedUser = await User.findOneAndUpdate(
        {email},
        {age},
        {new : true}
    )

    res.status(200).json({
        message : "Updated Successfully",
        data : updatedUser
    })
})

app.patch('/updatemany', async(req,res)=>{

    const updatedUsers = await User.updateMany(
        {password : "sona123"},
        {
            $set : {
                password : "newpassword123"
            }
        }
    )

    res.status(200).json({
        message : "Multiple Users Updated Successfully",
        data : updatedUsers
    })
})

app.delete('/delete', async(req, res) => {
    const {name} = req.body;

    const deletedUser = await User.deleteOne({name})

    res.status(200).json({
        message : "user deleted successfully",
        data : deletedUser
    })
})

app.delete('/deleteone', async(req,res)=>{

    const {email} = req.body

    const deletedUser = await User.deleteOne({
        email : email
    })

    res.status(200).json({
        message : "User Deleted Successfully",
        data : deletedUser
    })
})


app.delete('/deletemany', async(req,res)=>{

    const {email} = req.body

    const deletedUsers = await User.deleteMany({
        email : email
    })

    res.status(200).json({
        message : "Multiple Users Deleted",
        data : deletedUsers
    })
})

app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`)
})

