const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({

    roomNo: {
        type: String,
        required: [true, "Room number is required"],
        unique: true,
        trim: true
    },

    roomType: {
        type: String,
        required: true,
        enum: ["single", "double", "deluxe"]
    },

    pricePerNight: {
        type: Number,
        required: true,
        min: [1, "Price must be greater than zero"]
    },

    capacity: {
        type: Number,
        required: true,
        min: [1, "Capacity must be at least one"]
    },

    amenities: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        enum: ["avail", "maintenance"],
        default: "avail"
    }

}, {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" }
});

module.exports = mongoose.model("Room", roomSchema);