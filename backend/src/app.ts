import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from './routes/auth'
import threadRoutes from './routes/thread'

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/thread', threadRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});