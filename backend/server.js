import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import medicineRouter from './routes/medicineRouter.js';
import userRouter from './routes/userRouter.js';
import 'dotenv/config';
import cartRouter from './routes/cartRouter.js';
import orderRouter from './routes/orderRouter.js';

const app = express();

// ✅ Use the correct port (4000)
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

// Serve images statically
app.use("/images", express.static("uploads"));

// Connect MongoDB
connectDB();

// ✅ Add routers with correct paths
app.use("/api/medicine", medicineRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.get('/', (req, res) => {
  res.send("API Working");
});

// ✅ Start server
app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});
