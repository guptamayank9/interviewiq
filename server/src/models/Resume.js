const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
            index:true,
        },
        fileName:{
            type:String,
            required:true,
        },
        text:{
            type:String,
            required:true,
        },
        pages:{
            type:Number
        },
    },
    {
        timestamps:true
    }
);

module.exports = mongoose.model("Resume", resumeSchema);