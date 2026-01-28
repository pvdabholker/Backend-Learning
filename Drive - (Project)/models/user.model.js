const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true,
        minlength:[3, "username must be atleast 1 character long "]
    },

     email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true,
        minlength:[5, "email must be atleast 5 character long "]
    },
      password:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true,
        minlength:[5, "passowrd must be atleast 5 character long "]
    },
    
})

const user= mongoose.model('user', userSchema)

module.exports=user;

