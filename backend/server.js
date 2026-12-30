import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

// const express = require("express");
const app = express();
app.use(express.json());
connectDB();

app.use("/api/appointments", appointmentRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use(errorMiddleware);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});