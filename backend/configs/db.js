import mongoose from "mongoose"

const ConnectDB = async()=>{
    const mongodbURI = process.env.MONGODB_URI
    if(!mongodbURI){
        throw new Error("MONGODB_URI env variable not set")
    }

    mongoose.connection.on("connected",()=>{console.log("Database connected successfully")})
    await mongoose.connect(mongodbURI, {dbName:"resume-builder", serverSelectionTimeoutMS:5000})
}

export default ConnectDB
