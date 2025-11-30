const mongoose = require('mongoose');
const schema = mongoose.Schema;

const userSchema = new schema({
    email : {
        type : String ,
        required : true,
        unique : true
    },
    password : {
        type : String , 
         required : true 
    }, 
     role : {
        type : String, 
        enum : ['user', 'admin' , 'superadmin'] , 
        default : 'user',
        required : true
     }
}, { timestamps : true})

module.exports = mongoose.model("User" , userSchema );