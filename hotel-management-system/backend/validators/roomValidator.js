const { body, param } = require("express-validator");

const roomValidator = [

    body("roomNo")
        .trim()
        .notEmpty()
        .withMessage("Room number is required"),

    body("roomType")
        .isIn(["single", "double", "deluxe"])
        .withMessage("Invalid room type"),

    body("pricePerNight")
        .isFloat({ min: 1 })
        .withMessage("Price must be greater than zero"),

    body("capacity")
        .isInt({ min: 1 })
        .withMessage("Capacity must be a positive integer"),

    body("amenities")
        .optional()
        .isArray()
        .withMessage("Amenities must be an array"),

    body("status")
        .optional()
        .isIn(["avail", "maintenance"])
        .withMessage("Invalid room status")
];

const idValidator = [
    param("id").isMongoId().withMessage("Invalid room ID")
];

module.exports = { roomValidator, idValidator };