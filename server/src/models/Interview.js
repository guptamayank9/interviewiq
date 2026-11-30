const mongoose = require('mongoose');

const questionSchema =  new mongoose.Schema({
    text:{
        type:String,
        required:true
    },
    category:{
        type:String,
        enum:["technical", "project","hr"],
        required: true,
    },

});

const interviewSchema = new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
            index:true,
        },
        resume:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Resume",
            required:true,
        },

        role:{
            type:String,
            required:true,
        },
        level:{
           type:String,
           required:true,
        },
        questions: [questionSchema],
        status:{
            type:String,
            enum: ["in_progress", "completed"],
            default:"in_progress",
        },
        overallScore:{
            type:Number,
            default:null
        },
        summary:{
            overview:String,
            strengths:[String],
            weakness:[String],
        },
        scoredAt:{
            type:Date,
            default:null
        },

    },
    {timestamps: true}
);

module.exports = mongoose.model("Interview", interviewSchema);