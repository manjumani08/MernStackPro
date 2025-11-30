const jwt = require('jsonwebtoken')

//midddleware
const authMiddleware = async (req, res, next) => {
    try{
      const  authHeader = req.headers.authorization ;
      console.log(authHeader);
      const token = authHeader.split(' ')[1];
      const decode = jwt.verify(token, process.env.SECRET);
      req.user = decode ;
      next();
    }catch (err) {
      return res.status(401).json('No Token Provided')
    }
  }

  module.exports = authMiddleware;