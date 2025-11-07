import mongoose  from "mongoose"; 

function connectDB() {
    mongoose.connect("mongodb://Localhost:27017/SignUp")
    .then(() => {
        console.log("connected to mongodb successfully"); 
    })
    .catch((err) =>{
        console.error("error connecting to mongodb", err);   
    })
}

export default connectDB;