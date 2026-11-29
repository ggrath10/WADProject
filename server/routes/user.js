
const express = require('express');
const User = require('../models/user');
const router = express.Router();

// READ - Get all users
router.get('/getAllUsers', async (req, res) => {
    try {
        const users = await User.getAllUsers();
        res.send(users);
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
});

// CREATE - Register a new user
router.post('/register', async (req, res) => {
    try {
        const user = await User.register(req.body);
        res.status(201).send(user);
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

 // READ - Login a user
 router.post('/login', async (req, res) => {
    try {
        const user = await User.login(req.body);
        res.status(200).send(user);
    } catch (err) {
        res.status(401).send({
            message: err.message
        });
    }
});


module.exports = router;
