import { Backoffs, Queue } from "bullmq";
import { connection } from "../config/redis.js";

const emailQueue=new Queue("email-queue",{
    connection,
    defaultJobOptions:{
        removeOnComplete:true,
        removeOnFail:false,
        attempts:5,
        backoff:{
            type:"exponential",
            delay:5000
        }
    }
});

export default emailQueue;
