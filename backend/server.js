import express from  "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import todoRoutes from "./routes/todo.route.js"
import cors from "cors";


dotenv.config();
const app=express();
app.use(cors({
    origin: [
        "https://mern-todolist-frontend-j6vrqi6ul-shah-sawar-khan.vercel.app",
        "http://localhost:5173"
    ]
}));

const PORT=process.env.PORT || 5000;

 app.get("/",(req,res)=>{
res.send("server is working well");
});

app.use(express.json());

app.use("/api/todos",todoRoutes) 

await connectDB();

export default app;