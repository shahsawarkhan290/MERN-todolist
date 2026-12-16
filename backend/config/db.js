import mongoose from "mongoose"
import dns from "node:dns";

export const connectDB = async () => {
    try {
        dns.setServers(["8.8.8.8", "8.8.4.4"]);
     const conn = await mozngoose.connect(process.env.MONGO_URI)
        console.log("DB Connected")
    } catch (error) {
        console.log("Error occurred in db connection", error.message);
        process.exit(1);
    }

}
