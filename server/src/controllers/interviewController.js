const mongoose = require("mongoose");
const Resume = require("../models/Resume");
const Interview = require("../models/Interview");
const { generateQuestions, generateScores } = require("../services/geminiService");
const Answer = require("../models/Answer");

const LEVELS = ["fresher", "junior", "mid"];

// POST /api/interviews
const createInterview = async (req, res) => {
  // role user ka text hai, isliye saaf karo (line breaks hatao, trim karo)
  const role = String(req.body.role || "")
    .replace(/\s+/g, " ")
    .trim();
  const { level } = req.body;

  if (role.length < 2 || role.length > 80) {
    return res.status(400).json({
      message: "Please enter a valid role (2 to 80 characters)",
    });
  }

  if (!LEVELS.includes(level)) {
    return res.status(400).json({
      message: "Please choose a valid level",
    });
  }

  try {
    const resume = await Resume.findOne({ user: req.user._id }).sort({
      createdAt: -1,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Please upload your resume first",
      });
    }
    let questions;
    try {
      questions = await generateQuestions({
        resumeText: resume.text.slice(0, 12000),
        role,
        level,
      });
    } catch (err) {
      console.error("Gemini error: ", err.message);
      return res.status(502).json({
        message:
          "The AI couldn't generate questions right now. Please try again in a moment.",
      });
    }

    const interview = await Interview.create({
      user: req.user._id,
      resume: resume._id,
      role,
      level,
      questions,
    });

    res.status(201).json({ interview });
  } catch (err) {
    console.error("Create interview error: ", err.message);
    res.status(500).json({ message: "Failed to create interview" });
  }
};

// GET /api/interviews/:id

const getInterview = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      message: "Interview not found",
    });
  }

  try {
    // user bhi match karo, taaki koi dusre ka interview na dekh sake
    const interview = await Interview.findOne({ _id: id, user: req.user._id });

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }
    //Ab interview ke saath uske save hue answers bhi aate hain.
    //  Isse refresh karne par frontend ko pata chalta hai ki kahan tak ho chuka hai.
    const answers = await Answer.find({ interview: interview._id }).select(
  "question transcript scores overall feedback improvement timeSpentSec"
);
    res.json({ interview, answers });
  } catch (err) {
    console.error("Get interview error: ", err.message);
    res.status(500).json({
      message: "Failed to load interview",
    });
  }
};

// GET /api/interviews

const listInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select("role level status overallScore createdAt");

    res.json({ interviews });
  } catch (err) {
    console.error("List interviews error: ", err.message);
    res.status(500).json({
      message: "Failed to load interviews",
    });
  }
};

// POST /api/interviews/:id/answers

const submitAnswer = async (req, res) => {
  const { id } = req.params;
  const { questionId } = req.body;
  const transcript = String(req.body.transcript || "")
    .replace(/\s+/g, " ")
    .trim();

  const timeSpentSec = Math.min(
    Math.max(Number(req.body.timeSpentSec) || 0, 0),
    3600,
  );

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      message: "Interview not found",
    });
  }
  if (!mongoose.isValidObjectId(questionId)) {
    return res.status(400).json({
      message: "Invalid question",
    });
  }

  if (transcript.length < 10) {
    return res.status(400).json({
      message: "Your answer is too short. Please say a bit more.",
    });
  }
  if (transcript.length > 50) {
    return res.status(400).json({
      message: "Your answer is too long (max 500 characters)",
    });
  }

  try {
    const interview = await Interview.findOne({ _id: id, user: req.user._id });

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }

    // Ye question isi interview ka hona chahiye
    if (!interview.questions.id(questionId)) {
      return res.status(400).json({
        message: "Invalid question",
      });
    }
    // findOneAndUpdate + upsert: true: answer nahi hai to banao, pehle se hai to badal do. User kabhi dobara submit kare to duplicate nahi banta (unique index bhi yahi guarantee karta hai).
    await Answer.findOneAndUpdate(
      { interview: interview._id, question: questionId },
      { user: req.user._id, transcript, timeSpentSec },
      { upsert: true, setDefaultsOnInsert: true },
    );

    const answeredCount = await Answer.countDocuments({
      interview: interview._id,
    });

    res.status(201).json({
      answeredCount,
      total: interview.questions.length,
    });
  } catch (err) {
    console.error("Submit answer error : ", err.message);
    res.status(500).json({
      message: "Failed to save answer",
    });
  }
};

// POST /api/interviews/:id/score

const scoreInterview = async (req, res) => {

  const {id}  = req.params;

  if(!mongoose.isValidObjectId(id)){
    return res.status(404).json({
      message:"Interview not found"
    });
  }

  try {
    const interview = await Interview.findOne({_id: id, user: req.user._id});

    if(!interview){
      return res.status(404).json({
        message: "Interview not found"
      });
    }

    // Pehle se score ho chuka hai to Gemini ko dobara call nahi
    if(interview.scoredAt){
      return res.json({
        overallScore:interview.overallScore
      });
    }

    const answers =await Answer.find({
      interview:interview._id
    });
    const answerByQuestion = new Map(answers.map((a) =>[String(a.question), a]));

     // Question ke order me items banao, har question ka answer zaruri hai

     const items = [];
     for(const q of interview.questions) {
      const a = answerByQuestion.get(String(q._id));

      if(!a){
        return res.status(400).json({
          message:"Please answer all questions before getting your report",
        });
      }

      items.push({
        question: q.text,
        category: q.category,
        answer: a.transcript,
        answerId: a._id,
      });
     }

     let result;
     try {
      result = await generateScores({
        role: interview.role,
        level: interview.level,
        items,
      });
    } catch (err) {
      console.error("Scoring error:", err.message);
      return res.status(502).json({
        message:
          "The AI couldn't score your interview right now. Please try again in a moment.",
      });
    }

    const now = new Date();
    await Answer.bulkWrite(
      result.results.map((r, i) => ({
        updateOne :{
          filter:{ _id: items[i].answerId},
          update:{
            $set:{
               scores: r.scores,
              overall: r.overall,
              feedback: r.feedback,
              improvement: r.improvement,
              scoredAt: now,
            },
          },
        },
      }))
    );

     const average =
      result.results.reduce((sum, r) => sum + r.overall, 0) /
      result.results.length;

    interview.overallScore = Math.round(average * 10); // 0 se 100
    interview.summary = {
      overview: result.overview,
      strengths: result.strengths,
      weaknesses: result.weaknesses,
    };
    interview.status = "completed";
    interview.scoredAt = now;
    await interview.save();

    res.json({ overallScore: interview.overallScore });
    
  } catch (err) {
    console.error("Score interview error:", err.message);
    res.status(500).json({ message: "Failed to score interview" });
  }
};

// GET /api/interviews/stats
const getStats = async (req, res) => {
  try {
    const [scored, totalStarted, dimAgg] = await Promise.all([
      Interview.find({ user: req.user._id, scoredAt: { $ne: null } })
        .sort({ scoredAt: 1 })
        .select("role overallScore scoredAt"),
      Interview.countDocuments({ user: req.user._id }),
      Answer.aggregate([
        { $match: { user: req.user._id, scoredAt: { $ne: null } } },
        {
          $group: {
            _id: null,
            clarity: { $avg: "$scores.clarity" },
            depth: { $avg: "$scores.depth" },
            relevance: { $avg: "$scores.relevance" },
            confidence: { $avg: "$scores.confidence" },
            structure: { $avg: "$scores.structure" },
          },
        },
      ]),
    ]);

    const scores = scored.map((i) => i.overallScore);
    const completed = scores.length;

    const average = completed
      ? Math.round(scores.reduce((sum, s) => sum + s, 0) / completed)
      : null;
    const best = completed ? Math.max(...scores) : null;

    const dims = dimAgg[0];
    const dimensions = dims
      ? Object.fromEntries(
          ["clarity", "depth", "relevance", "confidence", "structure"].map(
            (key) => [key, Math.round(dims[key] * 10) / 10]
          )
        )
      : null;

    const history = scored.slice(-10).map((i) => ({
      id: i._id,
      role: i.role,
      score: i.overallScore,
      date: i.scoredAt,
    }));

    res.json({ completed, totalStarted, average, best, dimensions, history });
  } catch (err) {
    console.error("Stats error:", err.message);
    res.status(500).json({ message: "Failed to load stats" });
  }
};


module.exports = {
  createInterview,
  getInterview,
  listInterviews,
  submitAnswer,
  scoreInterview,
  getStats,
};
