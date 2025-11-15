const express = require('express');
const router = express.Router();
const homeController = require('../controller/home');   

router.get('/home', homeController.homePage);

module.exports = router;