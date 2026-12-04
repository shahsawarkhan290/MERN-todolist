import express from  "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import todoRoutes from "./routes/todo.route.js"

dotenv.config();
const app=express();
const PORT=process.env.PORT || 5000;

 app.get("/",(req,res)=>{
res.send("server is working well");
});

app.use(express.json());

app.use("/api/todos",todoRoutes) 

app.listen(5000,()=>{
    connectDB();
    console.log("server started ");
}); 