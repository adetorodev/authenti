
import authRouter from "./authRout.js";
import express from 'express';
import dotenv from 'dotenv';

dotenv.config();


const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
    res.send("Sever is running!");
})

const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));