import dotenv from 'dotenv';
dotenv.config();

import cors from "cors";

import express from 'express';
import adminRoutes from './src/routes/admin.js';
import userRoutes from './src/routes/user.js';
import listingRoutes from './src/routes/listing.js'
import authRoutes from './src/routes/auth.js';
import publicRoutes from './src/routes/public.js';

import './src/scheduler.js';

const app = express();
const Port = process.env.PORT || 4000;

app.use(cors({origin: ["http://localhost:5000", "http://127.0.0.1:5000"]}));

app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

// Middleware
app.use(express.json()); // parse JSON requests

// Routes
app.use('/api/user', userRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/auth', authRoutes);

app.use("/admin", adminRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('Marketplace backend is running');
});

// Start server
app.listen(Port, () => {
  console.log(`Server running on http://localhost:${Port}`);
});

