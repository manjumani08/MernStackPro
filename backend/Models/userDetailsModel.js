const mongoose = require('mongoose');
const schema = mongoose.Schema;

const userDetailSchmea =  schema({
    name : {
        type : String,
        required : true
    }, 
    Age : {
        type : Number, 
        required : true
    },
    Address : {
        type : String,
        required : true
    }
}, {timestamps : true})

module.exports = mongoose.model("userDetails" ,userDetailSchmea);