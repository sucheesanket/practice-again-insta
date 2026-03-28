
const mongoose=require("mongoose");

async function connectToDB() {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("The datavase is connected");
    
    
}
module.exports=connectToDB;
