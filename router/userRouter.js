const express = require('express');
const userController = require('../controller/userControler.js');
const router = express.Router();

router.post('/users', userController.addUser);
router.get('/users', userController.getUsers);
router.post('/users/:_id/exercises', userController.addExercise);
router.get('/users/:_id/logs',userController.getLoggs);

module.exports = router;