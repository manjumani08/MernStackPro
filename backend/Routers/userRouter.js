const express = require('express');
const router = express.Router();

//import files
const userModel = require('../Models/userModel')
const authMiddleware = require('../Middleware/middleware')


//get user data
router.get("/", authMiddleware, async (req, res) => {
    try {
      const response = await userModel.find({});
      res.status(200).json(response);
      console.log(response)
    } catch (err) {
      res.status(400).json(err.message);
    }
  });

  module.exports = router;