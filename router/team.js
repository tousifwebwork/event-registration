const express = require("express");
const router = express.Router();
const teamController = require("../controller/team");


router.get("/team", teamController.teamPage);

module.exports = router;
