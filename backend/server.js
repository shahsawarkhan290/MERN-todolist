import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import todoRoutes from "./routes/todo.route.js";
import cors from "cors";

dotenv.config();

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://mern-todolist-frontend-hv85f1ph1-shah-sawar-khan.vercel.app",
    "https://mern-todolist-frontend-d5j0ocmn4-shah-sawar-khan.vercel.app"
];

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is working well");
});

app.use("/api/todos", todoRoutes);

await connectDB();

export default app;