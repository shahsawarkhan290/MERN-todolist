import express from  "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import todoRoutes from "./routes/todo.route.js"
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors({
    origin: [
        "https://mern-todolist-frontend-seven.vercel.app",
        "https://mern-todolist-frontend-nu0osv1e0-shah-sawar-khan.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true
}));

 app.get("/",(req,res)=>{
res.send("server is working well");
});

app.use(express.json());

app.use("/api/todos",todoRoutes) 

app.listen(process.env.PORT || 5000, async () => {
    await connectDB();
    console.log("Server started");
});