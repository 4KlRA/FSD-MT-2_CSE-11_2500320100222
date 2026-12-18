const Room = require("../models/Room");

// POST: Create Room
exports.createRoom = async (req, res, next) => {
    try {
        const room = await Room.create(req.body);

        res.status(201).json({
            success: true,
            message: "Room created successfully",
            data: room
        });

    } catch (error) {
        next(error);
    }
};


// GET: All Rooms
exports.getRooms = async (req, res, next) => {
    try {
        const rooms = await Room.find();

        res.status(200).json({
            success: true,
            count: rooms.length,
            data: rooms
        });

    } catch (error) {
        next(error);
    }
};


// GET: Room By ID
exports.getRoomById = async (req, res, next) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            data: room
        });

    } catch (error) {
        next(error);
    }
};


// PUT: Update Room
exports.updateRoom = async (req, res, next) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room updated successfully",
            data: room
        });

    } catch (error) {
        next(error);
    }
};


// DELETE: Delete Room
exports.deleteRoom = async (req, res, next) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        const Booking = require("../models/Booking");

        const activeBooking = await Booking.findOne({
            roomId: room._id,
            bookingStatus: "confirmed",
            checkOut: { $gt: new Date() }
        });

        if (activeBooking) {
            return res.status(409).json({
                success: false,
                message: "Cannot delete a room with an active booking"
            });
        }

        await room.deleteOne();

        res.status(200).json({
            success: true,
            message: "Room deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};