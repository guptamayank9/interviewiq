const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true,
    },
    interview:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Interview",
        required:true,
    },
    question:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
    transcript:{
        type:String,
        required:true,
    },
    timeSpentSec:{
        type:Number,
        default:0
    },
    scores:{
        clarity:Number,
        depth:Number,
        relevance:Number,
        confidence:Number,
        structure:Number,
    },
    overall:Number,
    feedback:String,
    imporvement:String,
    scoredAt:Date,

},
{
    timestamps:true
}
);

/// Ek interview ke ek question ka sirf ek answer
answerSchema.index({interview:1, question:1}, {unique:true});

module.exports = mongoose.model("Answer", answerSchema);