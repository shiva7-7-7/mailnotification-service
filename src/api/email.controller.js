import emailQueue from "../queues/email.queue.js";

export async function sendMail(req,res,next){
    const {to,subject,html}=req.body;
    if(!to || !subject || !html){
        return res.status(400).json({status:"failed",message:"require sufficient data"})
    }
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!regex.test(to)){
        return res.status(400).json({status:"failed",message:"invalid email"});
    }
    const response=await emailQueue.add("send email",{to,subject,html});
    console.log(response);
    res.status(201).json({
        status:"pass",
        message:`mail send to ${to}`
    })
}