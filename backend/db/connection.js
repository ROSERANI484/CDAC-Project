import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose.connect("mongodb://localhost:27017/Dashboard") // Promise
  .then(() => {
    console.log("MongoDB is connected");
    })
  .catch((err) => {
    console.log("Error in Mongo Connection");
  });
};

export default connectDB;
