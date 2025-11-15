const express = require("express");
const router = express.Router();
const eventsController = require("../controller/events");


router.get("/events", eventsController.eventsPage);

module.exports = router;
