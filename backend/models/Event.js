const mongoose = require("mongoose");
const eventSchema = new mongoose.Schema({
    eventName: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    venue: {
        type: String,
        required: true
    },

    totalSeats: {
        type: Number,
        required: true
    },

    availableSeats: {
        type: Number,
        required: true
    },

    price: {
        type: Number,
        required: true
    }
});
const Event = mongoose.model("Event", eventSchema, "EventBooking");
module.exports = Event;
