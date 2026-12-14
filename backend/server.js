import express from  "express";
import mongoose from "mongoose"
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import todoRoutes from "./routes/todo.route.js"
import cors from "cors";


dotenv.config();
const app=express();
import express from "express";
import cors from "cors";

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://mern-todolist-frontend-hv85f1ph1-shah-sawar-khan.vercel.app"
];

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
 app.get("/",(req,res)=>{
res.send("server is working well");
});

app.use(express.json());

app.use("/api/todos",todoRoutes) 

await connectDB();

export default app;