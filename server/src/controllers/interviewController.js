const mongoose = require('mongoose');
const Resume = require('../models/Resume');
const Interview = require('../models/Interview');
const {generateQuestions} = require('../services/geminiService');



const LEVELS = ["fresher", "junior", "mid"];

// POST /api/interviews
const createInterview = async (req, res) => {
    // role user ka text hai, isliye saaf karo (line breaks hatao, trim karo)
    const role = String(req.body.role || "").replace(/\s+/g, " ").trim();
    const {level} = req.body;

    if(role.length <2 || role.length >80){
        return res.status(400).json({
            message:"Please enter a valid role (2 to 80 characters)"
        })
    }

    if(!LEVELS.includes(level)){
        return res.status(400).json({
            message:"Please choose a valid level"
        });
    }

    try {
        const resume = await Resume.findOne({user:req.user._id}).sort({createdAt: -1});

        if(!resume){
            return res.status(404).json({
                message:"Please upload your resume first"
            });
        }
        let questions;
        try {
            questions = await generateQuestions({
                resumeText: resume.text.slice(0,12000),
                role,
                level,
            });
            
        } catch (err) {
            console.error("Gemini error: ", err.message);
            return res.status(502).json({
                message:"The AI couldn't generate questions right now. Please try again in a moment.",
            });
        }
        
        const interview = await Interview.create({
            user: req.user._id,
            resume: resume._id,
            role,
            level,
            questions,
        });

        res.status(201).json({interview});

    } catch (err) {

        console.error("Create interview error: ", err.message);
        res.status(500).json({message:"Failed to create interview"});
        
    }
};

// GET /api/interviews/:id

const getInterview = async (req, res) => {
    
    const {id} = req.params;

    if(!mongoose.isValidObjectId(id)){
        return res.status(404).json({
            message:"Interview not found"
        });
    }

    try {
         // user bhi match karo, taaki koi dusre ka interview na dekh sake
         const interview = await Interview.findOne({_id : id, user: req.user._id});

         if(!interview){
            return res.status(404).json({
                message:"Interview not found"
            });
         }

         res.json({interview});
        
    } catch (err) {

        console.error("Get interview error: ", err.message);
        res.status(500).json({
            message:"Failed to load interview"
        });
        
    }
};

// GET /api/interviews

const listInterviews = async (req, res) => {

    try {
        const interviews = await Interview.find({user:req.user._id})
        .sort({createdAt: -1})
        .select("role level status overallScore createdAt");

        res.json({interviews});
        
    } catch (err) {

        console.error("List interviews error: ", err.message);
        res.status(500).json({
            message:"Failed to load interviews"
        });
        
    }
    
};

module.exports = {
    createInterview,
    getInterview,
    listInterviews
};