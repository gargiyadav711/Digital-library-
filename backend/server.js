const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const eventRoutes = require("./routes/eventRoutes");
require("dotenv").config();
const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
        if (error.message.includes("ECONNREFUSED")) {
            console.error("Start MongoDB locally, or update MONGO_URI in backend/.env.");
        }
    });

app.get("/", (req, res) => {
    res.send("Event Seat Booking Backend is running!");
});
app.use("/api/events", eventRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});