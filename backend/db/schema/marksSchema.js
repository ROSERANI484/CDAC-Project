import mongoose from "mongoose";


const marksSchema=new mongoose.Schema({
    semester:{type:String,required:true},
    subName:{type:String,required:true},
    assignedFaculty:{type:String,required:true},
//-------- Continue after creating frontend------
//     midTerms:[{
//         studId:{type:mongoose.Schema.Types.ObjectId,required:true},
//         marks:{type:Number, default: 0},
//     }],
//     midTerms:[{
//         studId:{type:mongoose.Schema.Types.ObjectId,required:true},
//         marks:{type:Number, default: 0},
//     }],
});

const Marks=mongoose.model("Marks", marksSchema);

export default Marks;
