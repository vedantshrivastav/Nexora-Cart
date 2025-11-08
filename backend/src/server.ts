import express from "express"
import cors from 'cors'
import { connectDB } from "./db/config"
import router from "./routes/route"
const PORT = 3000
const app = express()

app.use(express.json())
app.use(cors())
app.use('/api',router)

async function startServer(){
    try{
        await connectDB()
        app.listen(PORT,() => {
            console.log(`server running on ${PORT}`)
        })
    }
    catch(e){
        console.log('Error starting the server',e)
    }
}
startServer()
