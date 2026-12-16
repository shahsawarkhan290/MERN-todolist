import mongoose from "mongoose"
import dns from "node:dns";

export const connectDB = async () => {
    try {
            if (mongoose.connection.readyState === 1) return;

        dns.setServers(["8.8.8.8", "8.8.4.4"]);
     const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log("DB Connected")
    } catch (error) {
        console.log("Error occurred in db connection", error.message);
    }

}
