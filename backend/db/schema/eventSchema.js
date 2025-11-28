import mongoose from "mongoose";

const eventSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        minLength:100,
    },
    description:{
        type:String,
        required:true,
    },
    participationLink:{
        type:String
    }

});

const Event=mongoose.model("Event",eventSchema);

export default Event;