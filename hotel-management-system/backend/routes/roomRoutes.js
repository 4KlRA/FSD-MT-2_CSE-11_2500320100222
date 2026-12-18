const express = require("express");
const router = express.Router();

const {
    createRoom,
    getRooms,
    getRoomById,
    updateRoom,
    deleteRoom
} = require("../controllers/roomController");

const {
    roomValidator,
    idValidator
} = require("../validators/roomValidator");

const validate = require("../middleware/validateMiddleware");

router.post("/", roomValidator, validate, createRoom);

router.get("/", getRooms);

router.get("/:id", idValidator, validate, getRoomById);

router.put("/:id", idValidator, roomValidator, validate, updateRoom);

router.delete("/:id", idValidator, validate, deleteRoom);

module.exports = router;