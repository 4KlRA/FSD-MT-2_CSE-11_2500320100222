
const Booking = require("../models/Booking");
const Customer = require("../models/Customer");
const Room = require("../models/Room");

// POST: Create a room booking
exports.createBooking = async (req, res, next) => {
  try {
    const {
      customerId,
      roomId,
      checkInDate,
      checkOutDate,
      numberOfGuests
    } = req.body;

    // Check required fields
    if (
      !customerId ||
      !roomId ||
      !checkInDate ||
      !checkOutDate ||
      numberOfGuests === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All booking fields are required"
      });
    }

    // Validate IDs
    if (
      !require("mongoose").isValidObjectId(customerId) ||
      !require("mongoose").isValidObjectId(roomId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID or room ID"
      });
    }

    // Validate dates
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (
      Number.isNaN(checkIn.getTime()) ||
      Number.isNaN(checkOut.getTime()) ||
      checkOut <= checkIn
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid dates are required and checkout must be after check-in"
      });
    }

    if (!Number.isInteger(Number(numberOfGuests)) ||
        Number(numberOfGuests) < 1) {
      return res.status(400).json({
        success: false,
        message: "Number of guests must be a positive integer"
      });
    }

    // Find customer and room
    const customer = await Customer.findById(customerId);
    const room = await Room.findById(roomId);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found"
      });
    }

    // Check room maintenance status
    if (room.status !== "avail") {
      return res.status(400).json({
        success: false,
        message: "Room is not available for booking"
      });
    }

    // Check room capacity
    if (Number(numberOfGuests) > room.capacity) {
      return res.status(400).json({
        success: false,
        message: "Number of guests exceeds room capacity"
      });
    }

    // Check overlapping confirmed bookings
    const existingBooking = await Booking.findOne({
      roomId,
      bookingStatus: "confirmed",
      checkInDate: { $lt: checkOut },
      checkOutDate: { $gt: checkIn }
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: "Room is already booked for the selected dates"
      });
    }

    // Calculate booking amount
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    const nights = Math.ceil(
      (checkOut - checkIn) / millisecondsPerDay
    );

    const totalAmount = nights * room.pricePerNight;

    // Create booking
    const booking = await Booking.create({
      customerId,
      roomId,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      numberOfGuests: Number(numberOfGuests),
      totalAmount,
      bookingStatus: "confirmed"
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate("customerId")
      .populate("roomId");

    res.status(201).json({
      success: true,
      message: "Room booked successfully",
      data: populatedBooking
    });

  } catch (error) {
    next(error);
  }
};


// GET: Retrieve all bookings
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId")
      .populate("roomId")
      .sort({ bookingDate: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    next(error);
  }
};


// GET: Retrieve booking by ID
exports.getBookingById = async (req, res, next) => {
  try {
    if (!require("mongoose").isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    const booking = await Booking.findById(req.params.id)
      .populate("customerId")
      .populate("roomId");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });

  } catch (error) {
    next(error);
  }
};


// GET: Retrieve bookings by customer ID
exports.getBookingsByCustomer = async (req, res, next) => {
  try {
    const { customerId } = req.params;

    if (!require("mongoose").isValidObjectId(customerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID"
      });
    }

    const customer = await Customer.findById(customerId);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    const bookings = await Booking.find({ customerId })
      .populate("customerId")
      .populate("roomId")
      .sort({ bookingDate: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    next(error);
  }
};


// PUT: Cancel booking
exports.cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!require("mongoose").isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID"
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    if (booking.bookingStatus === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled"
      });
    }

    booking.bookingStatus = "cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking
    });

  } catch (error) {
    next(error);
  }
};