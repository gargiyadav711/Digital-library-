
const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Event = require("../models/Event");

// POST: Book seats
router.post("/", async (req, res) => {
    try {

        const { eventId, userName, seatsBooked } = req.body;

        // Find the event
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        // Check available seats
        if (seatsBooked > event.availableSeats) {
            return res.status(400).json({
                message: "Not enough seats available"
            });
        }

        // Create booking
        const newBooking = new Booking({
            eventId,
            userName,
            seatsBooked
        });

        // Save booking
        const savedBooking = await newBooking.save();

        // Reduce available seats
        event.availableSeats =
            event.availableSeats - seatsBooked;

        await event.save();

        res.status(201).json({
            message: "Seats booked successfully!",
            booking: savedBooking,
            availableSeats: event.availableSeats
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
