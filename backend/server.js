import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './config/routes/userRoute.js';
import productRouter from './config/routes/productRoute.js';
import cartRouter from './config/routes/cartRoute.js';
import orderRouter from './config/routes/OrderRoute.js';

// App config
const app = express();
const port = process.env.PORT || 4000;
connectDB();
connectCloudinary();

// Middleware
app.use(express.json());
app.use(cors());

// API endpoints
app.get('/', (req, res) => {
    res.send('API working');
});

app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

app.listen(port, () => console.log(`Server is running on port ${port}`));