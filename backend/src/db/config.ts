import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()
const MONGO_URL = process.env.MONGO_URL
export async function connectDB(){
    try{
        await mongoose.connect(MONGO_URL!)
        console.log("MONGO DB Connected")
    }
    catch(e){
        console.log("Error Connecting to DB",e)
    }
}