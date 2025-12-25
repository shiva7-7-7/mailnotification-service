import {Redis} from 'ioredis'
import dotenv from 'dotenv'

dotenv.config();
// shared redis connection
export const connection=new Redis(process.env.REDIS_URL,{
    maxRetriesPerRequest:null
});

connection.on("connect",()=>{
    console.log("redis connected");
})