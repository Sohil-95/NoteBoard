import mongoose from "mongoose";


export const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGOBD_URI)
        console.log("mongoDB connected succesfully!!");
    }
    catch(error){
        console.error("Error connected to mongodb",error);
        process.exit(1);
    }
}