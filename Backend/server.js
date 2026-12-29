import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js"
import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.use("/api",chatRoutes);

app.get("/",(req,res)=>{
    res.send("App is Running..")
});

app.listen(PORT, () => {
    console.log(`Listing at port ${PORT}!`);
    connectDB();
});


//Data base connection...
const connectDB = async()=>{
    try {
        await mongoose.connect (process.env.MONGODB_URL);
        console. log ("Connected with Database!");
    } 
    catch(err) {
        console. log("Failed to connect with Db", err)
    }
};