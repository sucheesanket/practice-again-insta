const authModel=require("../models/user.model")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

async function registerController(req,res){
    const {username,email,password,bio,profileImage}=req.body;

    const isUserAlreadyExists=await authModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(isUserAlreadyExists){
        return res.status(409)
        .json({
            message:"The user is already exists " + (isUserAlreadyExists.email==email?" through the email ":" through the username")
        })
    }
    const hash=await bcrypt.hash(password,10)
    const user=await authModel.create({
        username,
        email,
        password:hash,
        bio,
        profileImage
    })
    const token=jwt.sign(
        {
            id:user._id,
            username:user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    res.cookie("token",token)
    res.status(201).json({
        message:"the user is registered successfully",
        user:{
            email:user.email,
            username:user.username,
            bio:user.bio,
            profileImage:user.profileImage
        }
    })

}
async function loginController(req,res){
    const {username,email,password}=req.body;
    const user= await authModel.findOne({
        $or:[
            {username : username},
            {email:email}
        ]
    })
    if(!user){
        res.status(204)
        .json({
            message:"the useer is not existed by the way"
        })
    }

    const isPasswordValid=await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        return res.status(209)
        .json({
            message:"The password is invalid"
        })
    }
    const token=jwt.sign(
        {
            id:user._id,
            username:user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    res.cookie("token",token)

    res.status(201)
    .json({
        message:"The is loggedIn successfully to the portal",
        user:{
            username:user.username,
            email:user.email,
            bio:user.bio,
            profileImage:user.profileImage
        }
    })
}

module.exports={
    registerController,
    loginController
}


