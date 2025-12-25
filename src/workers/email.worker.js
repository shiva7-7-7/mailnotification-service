import { Worker } from "bullmq";
import { connection } from "../config/redis.js";
import { transporter } from "../config/mailer.js";
import dotenv from 'dotenv';
dotenv.config();
const worker=new Worker("email-queue",async (job)=>{
    const {to,subject,html}=job.data;
    await transporter.sendMail({
        from:process.env.EMAIL_FROM,
        to,
        subject,
        html
    }); 
},
{connection,concurrency:5});

worker.on("completed",(job)=>{
    console.log(`Email send to ${job.data.to}`);
})

worker.on("failed",(job,error)=>{
    console.error(`Email failed to ${job.data.to},`,error.message);
})