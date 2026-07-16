// model / schema = structure of data / nature of data

const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required: true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
,
role:{
    type:String,
    enum:['admin','user']
}
}, {timestamps:true})
module.exports = mongoose.model('User', userSchema);