
const dns = require("dns");
const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Event Seat Booking Backend is running!");
});

// Event routes
app.use("/api/events", eventRoutes);

// Booking routes
app.use("/api/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;

async function connectMongoDB() {
    const uri = process.env.MONGO_URI;
    if (!uri) {
        throw new Error("MONGO_URI is not defined in backend/.env");
    }

    const configuredDns = process.env.DNS_SERVERS
        ? process.env.DNS_SERVERS.split(",").map((s) => s.trim()).filter(Boolean)
        : null;

    if (configuredDns?.length) {
        dns.setServers(configuredDns);
    }

    try {
        await mongoose.connect(uri);
    } catch (error) {
        const isDnsSrvError =
            !configuredDns?.length &&
            uri.startsWith("mongodb+srv://") &&
            (error.code === "ETIMEOUT" || error.code === "ECONNREFUSED") &&
            (error.syscall === "querySrv" ||
                error.syscall === "queryTxt" ||
                /query(Srv|Txt)/i.test(error.message));

        if (!isDnsSrvError) {
            throw error;
        }

        const fallbackServers = ["8.8.8.8", "1.1.1.1"];
        console.warn(
            `System DNS failed (${error.message}). Retrying MongoDB connection using DNS servers: ${fallbackServers.join(", ")}`
        );
        dns.setServers(fallbackServers);
        await mongoose.connect(uri);
    }
}

// Connect MongoDB and start server
async function startServer() {
    console.log("Connecting to MongoDB...");
    try {

        await connectMongoDB();
        console.log("MongoDB Connected Successfully!");
        console.log("Database Name:", mongoose.connection.name);

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error("MongoDB Connection Error:", error.message);
        if (/query(Srv|Txt)/i.test(error.message)) {
            console.error(
                "Tip: Your network may be blocking DNS SRV lookups. Try setting your Windows DNS to 8.8.8.8/1.1.1.1, disabling VPN/firewall restrictions, or using MongoDB Atlas's standard (non-SRV) mongodb:// connection string in backend/.env."
            );
        }
        process.exit(1);

    }
}

startServer();
