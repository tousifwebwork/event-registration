const express = require("express");
const router = express.Router();
const registrationController = require("../controller/registration");


router.get("/registration", registrationController.registrationPage);
router.post("/registration", registrationController.postregistratione);

module.exports = router;
