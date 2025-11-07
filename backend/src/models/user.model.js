import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    gmail:{
        type:String,
        required:true,
        unique:true

    },
    password:{
        type:String,
        required:true

    }
})

const userModel = mongoose.model("User",userSchema);

export default userModel;