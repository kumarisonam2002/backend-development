import express from 'express'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'

const app=express()
dotenv.config()
app.use(express.json())

const transporter= nodemailer.createTransport({
    service: "gmail",
    
    auth:{
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

transporter.verify((error,success)=>{
    if(error){
        console.log("SMTP  Connection Error");
        console.log(error);
    }else{
        console.log("STMP Server is Ready");
    }
});

app.post("/send-email", async(req,res)=>{
    try{
        const {to,subject,message}=req.body;

        if(!to || !subject || !message){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            });
        }

        const mailOption = {
            from: process.env.SMTP_USER,

            to: to,

            subject : subject,

            text: message,
        };

        const info = await transporter.sendMail(mailOption);

        res.status(200).json({
            success:true,
            message:"Email sent succesfully",
            messageId: info.messageId,
        });
    } catch(error) {
        console.log("Email Sending Error:", error);

        res.status(500).json({
            success:false,
            message:"failed to send email",
        });
    }
});


const PORT=process.env.PORT;

app.listen(process.env.PORT, ()=>{
    console.log("Server running on ", process.env.PORT)
})
