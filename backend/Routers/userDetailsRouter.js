const express = require('express');
const router = express();

//import model here 
const userDetails = require('../Models/userDetailsModel')
const authMiddleware = require('../Middleware/middleware')

 //post userDetails 
 router.post('/Details' , async ( req, res) => {
    try{
        const { name, age, address} = req.body ;
        const response = await userDetails.create({ name , Age : age , Address : address});
        res.status(200).json(response);
    }catch (err) {
        res.status(400).json(err.message)
    }
 });

  //get userDetails 
  router.get('/Details' ,authMiddleware, async ( req, res) => {
    try{
        const { page , limit } = req.query;
        const skip = (page - 1) * limit ;
        const response = await userDetails.find({}).sort({ _id : -1}).skip(skip).limit(limit);
        res.status(200).json(response);
    }catch (err) {
        res.status(400).json(err.message)
    }
 });

 module.exports = router;