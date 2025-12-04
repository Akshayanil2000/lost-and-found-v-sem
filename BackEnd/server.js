import express from 'express';
import cors from 'cors';
import './models/database.js'; // Import database connection

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`, req.body);
  next();
});

// Importing Routes
import myItemsRouter from "./models/myitems.js";
app.use("/my-items", myItemsRouter);

import signinRouter from "./models/signin.js";
app.use("/signin", signinRouter);

import loginRouter from "./models/login.js";
app.use("/login", loginRouter);

import productRouter from "./models/product.js";
app.use("/products", productRouter);

import addproductRouter from "./models/addproduct.js";
app.use("/add-product", addproductRouter);

import sproductRouter from "./models/sproduct.js"; // Fetch single product with username
app.use("/product", sproductRouter);

import dproductRouter from "./models/delete.js";
app.use("/delete-item", dproductRouter);

import myproductRouter from "./models/myproduct.js";
app.use("/my-item", myproductRouter);

import historyRouter from "./models/history.js";
app.use("/history", historyRouter);

import eproductRouter from "./models/edit.js";
app.use("/update-item", eproductRouter);

import imgRouter from "./models/imageupload.js";
app.use("/upload-image", imgRouter);

// Health Check Endpoint
app.get('/api/status', (req, res) => {
    res.status(200).json({ status: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  console.error('Error stack:', err.stack);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

// Start the Server
const PORT = 8082;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
