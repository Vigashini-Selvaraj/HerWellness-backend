// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const calendarRoutes = require("./routes/calendar");

const app = express();

// Allow all origins for development
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(
  `mongodb+srv://Vigashini:${process.env.DB_PASSWORD}@vigashini.dygzths.mongodb.net/HerWellness?retryWrites=true&w=majority`
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/calendar", calendarRoutes);


// Start server
// backend/server.js
const PORT = 3000; // force backend to 3000
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
