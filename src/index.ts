import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database";
import cookieParser from "cookie-parser";
import cors from "cors";
import router from "./routes/router";
import { globalErrorHandler } from "./middleweres/errorHandler";

// Load environment variables
dotenv.config();
// Get allowed origin from environment variable
const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
const corsOptions = {
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
};

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/institutions', institutionRoutes);

app.use("/v1", router);

// Health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        message: "Server is running",
        timestamp: new Date().toISOString(),
    });
});

// 404 handler
app.use("*", (req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use(globalErrorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`🔐 Auth API: http://localhost:${PORT}/api/auth`);
});