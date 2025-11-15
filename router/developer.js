const express = require("express");
const router = express.Router();
const developerController = require("../controller/developer");


router.get("/developer", developerController.developerPage);

module.exports = router;
