const mongoose=require("mongoose")
const authSchema= new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"the username is already exists"],
        required:[true,"you must be entered username"]
    },
    email:{
        type:String,
        unique:[true,"the email is already exist"],
        required:[true,"you must be entered email"]
    },
    password:{
        type:String,
        required:[true,"you must be entered password"]
    },
    bio:String,
    profileImage:{
        type:String,
        default:["https://ik.imagekit.io/sucheesanket/username-icon-png-6-255353659.jpg?updatedAt=1771293680801"]
    }
})

const authModel=mongoose.model("users",authSchema);
module.exports=authModel;
