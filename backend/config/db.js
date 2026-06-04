import mongoose from "mongoose"

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://pamoda:030512@cluster0.4b5b7pp.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}
