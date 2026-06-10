import express from 'express'
import dotenv from 'dotenv'
import { Resend } from 'resend'

const app=express()
dotenv.config()
app.use(express.json())

const resend = new Resend(process.env.RESEND_API_KEY);


app.post("/send-email", async(req,res)=>{
    try{
        const { email, name } =req.body;

        if(!email || !name) {
            return res.status(400).json({
                success:false,
                message: "Email and Name are required"
            });
        }

        const response  =await resend.emails.send({
            from:"onboarding@resend.dev",
            to:email,
            subject:"welcome guys",
            html:`
                <h1>Hello ${name} </h1>
                <p>Welcome to our platform.</p>
                <p>Thank you joining us</p>
            `
        });

        res.status(200).json({
            success:true,
            message:"Email send successfully",
            data: Response
        });

    }catch(error) {
        console.error("Email Error:", error);

        res.status(500).json({
            success:false,
            message:"Failed to send email",
            error: error.message
        });
    }
});

const PORT=process.env.PORT;

app.listen(process.env.PORT, ()=>{
    console.log("Server running on ", process.env.PORT)
})
