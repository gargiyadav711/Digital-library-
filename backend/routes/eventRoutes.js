const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

router.post("/", async (req, res) => {
    try {
        const eventData = {
            ...req.body,
            availableSeats: req.body.availableSeats ?? req.body.totalSeats,
            price: req.body.price ?? 0
        };
        const newEvent = new Event(eventData);
        const savedEvent = await newEvent.save();
        res.status(201).json(savedEvent);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});
// GET: Fetch all events
router.get("/", async (req, res) => {
    try {
        const events = await Event.find();

        res.status(200).json({
            message: "Events fetched successfully",
            events: events
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;
