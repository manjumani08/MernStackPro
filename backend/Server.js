require('dotenv').config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const cookie = require('cookie-parser');

//Import files 
const userRouter = require('./Routers/userRouter');
const authRouter = require('./Routers/authRouter');
const userDetailsRouter = require('./Routers/userDetailsRouter');

//middlewares
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true, 
  }));
app.use(cookie());
app.use(express.json())

//Setting up routers 
app.use('/api/user' , userRouter);
app.use('/api/user' , authRouter);
app.use('/api/user' , userDetailsRouter);

//connec to mongoose
mongoose.connect(process.env.DB)
.then(() => console.log('DB Connected'))
.catch(err => console.log(err.message))


//listen to server
app.listen(process.env.PORT , () =>{
    console.log(`Server running on th port`)    
})

