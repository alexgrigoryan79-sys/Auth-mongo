const express = require('express');
const router = express.Router();
const UserController = require("./mongo.auth.controller");

router.post('/register', UserController.createUser);
router.post('/login', UserController.loginUser);
router.get('/users', UserController.getAllUsers);
// router.get('/user/:id', UserController.getUserById);

module.exports = router;