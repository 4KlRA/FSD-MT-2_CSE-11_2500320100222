const { body } = require("express-validator");

const bookingValidator = [

    body("customerId")
        .isMongoId()
        .withMessage("Invalid customer ID"),

    body("roomId")
        .isMongoId()
        .withMessage("Invalid room ID"),

    body("checkIn")
        .isISO8601()
        .withMessage("Invalid check-in date"),

    body("checkOut")
        .isISO8601()
        .withMessage("Invalid check-out date"),

];

module.exports = bookingValidator;