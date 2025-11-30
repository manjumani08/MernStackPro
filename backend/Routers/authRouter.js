const express = require('express');
const router = express.Router();
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


//Import files 
const userModel = require('../Models/userModel');

//create token function
const createToken = (id ,role) => {
    return jwt.sign({ id , role }, process.env.SECRET, { expiresIn: "1m" });
  };

 //create refreshtoken function
const createRefreshToken = (id ,role) => {
  return jwt.sign({ id , role }, process.env.REFRESH_SECRET, { expiresIn: "30d" });
};

//signup user data
router.post("/signup", async (req, res) => {
    try {
      const { email, password } = req.body;
  
      if (!email || !password) {
        throw Error("This field must be filled");
      }
      if (!validator.isEmail(email)) {
        throw Error("not valid email");
      }
      if (!validator.isStrongPassword(password)) {
        throw Error("please enter strong password");
      }
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(password, salt);
      const response = await userModel.create({ email, password: hash });
      const accesstoken = createToken(response._id,response.role);

      //creating refreshToken
      const refreshToken = createRefreshToken(response._id, response.role);

      res.cookie("refreshToken", refreshToken, {
        httpOnly:true,
        secure: false,
        sameSite: 'lax',
        maxAge:30*24*60*60*1000,
    }); 

      res.status(200).json({accesstoken});
    } catch (err) {
      res.status(400).json(err.message);
    }
  });
  
  //signin 
  router.post("/signin", async (req, res) => {
      try {
        const { email, password } = req.body;
    
        if (!email || !password) {
          throw new Error("This field must be filled");
        }      
        const userExist = await  userModel.findOne({email})
        console.log(userExist);

        if(!userExist){
          throw new Error("This user is not exist")
        }
        const passwordCheck = await bcrypt.compare(password, userExist.password)
        if(!passwordCheck){
          throw new Error("Invalid Password")
        }
        const accesstoken = createToken(userExist._id,userExist.role);
        console.log(accesstoken)
        //creating refreshToken
        const refreshToken = createRefreshToken(userExist._id, userExist.role);

        res.cookie("refreshToken", refreshToken, {
            httpOnly:true,
            secure: false,
            sameSite: 'lax',
            maxAge:30*24*60*60*1000,
        });         
        res.status(200).json({accesstoken});
      } catch (err) {
        res.status(400).json(err.message);
      }
    });
  
    //refreshToken
    router.post("/refresh", async(req,res) => {
      try{
          const refreshToken = req.cookies.refreshToken;
          console.log(refreshToken)
          if(!refreshToken){
              return res.status(403).json("refresh token not available")
          }
          const decode = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
          const newToken = createToken(decode.id,decode.role);
          return res.status(200).json({"token": newToken})
      }catch(err){
          return res.status(403).json({ message: "Invalid or expired refresh token" });
      }
  });
    module.exports = router;