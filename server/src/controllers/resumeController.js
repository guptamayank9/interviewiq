const pdf = require('pdf-parse');
const Resume = require('../models/Resume');


// Response me poora text nahi, sirf preview bhejte hain

const toResponse = (resume) => ({
    _id : resume._id,
    fileName: resume.fileName,
    pages: resume.pages,
    charCount: resume.text.length,
    preview: resume.text.slice(0,600),
    createdAt: resume.createdAt,
});

// POST /api/resumes

const uploadResume = async(req, res) =>{
    if(!req.file){
        return res.status(400).json({
            message:"Please upload a PDF file"
        });
    }

    let data;
    try {
        data = await pdf(req.file.buffer);
        
    } catch (error) {
        return res.status(422).json({
            message:"This is not a valid PDF or is corrupted"
        });
    }
     // Extra spaces aur khaali lines saaf karo
     const text = data.text
         .replace(/[ \t]+\n/g, "\n")
         .replace(/\n{3,}/g, "\n\n")
         .trim();

      // Scanned / image wali PDF me text nahi milta
      if(text.length <100){
        return res.status(422).json({
            message:"We couldn't read text from this PDF. It may be a scanned or image-based resume. Please upload a text-based PDF."
        });
      }
      
      try {

        const resume = await Resume.create({
            user:req.user._id,
            fileName: req.file.originalname,
            text,
            pages: data.numpages,
        });

        res.status(201).json({resume: toResponse(resume)});
        
      } catch (error) {

        console.error("Resume save error: ", err.message);
        res.status(500).json({
            message:"Failed to save resume"
        });
        
      };
};

// GET /api/resumes/latest

const getLatestResume = async (req, res) =>{

    try {
        const resume = await Resume.findOne({ user: req.user._id}).sort({createdAt: -1});

        res.json({
            resume: resume ? toResponse(resume) : null
        });
        
    } catch (error) {

        console.error("Resume fetch error:", err.message);
        res.status(500).json({
            message:"Failed to load resume"
        });
        
    }
};


module.exports = {
    uploadResume, getLatestResume
}