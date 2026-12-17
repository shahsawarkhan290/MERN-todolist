import express from  "express";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import todoRoutes from "./routes/todo.route.js"
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors({
    origin: [
        "https://mern-todolist-frontend-five.vercel.app",
        "https://mern-todolist-frontend-rosy.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]
}));
 app.get("/",(req,res)=>{
res.send("server is working well");
});

app.use(express.json());

 
app.use(async (req, res, next) => {
  try { await connectDB(); next(); 
  }
  catch (e) { res.status(500).json({ message: e.message }); }
});

if (!process.env.VERCEL) {
  app.listen(process.env.PORT || 5000, () => console.log("Server started"));
}
app.use("/api/todos",todoRoutes) 

export default app;