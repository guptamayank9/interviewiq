require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const authRoutes = require('./src/routes/authRoutes');
const resumeRoutes = require('./src/routes/resumeRoutes');
const interviewRoutes = require('./src/routes/interviewRoutes');





const app = express();



app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true,
}));

app.use(express.json());
app.use(cookieParser());



app.get('/api/health', (req, res)=>{
    res.json({
        ok:true
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/interviews', interviewRoutes);



const PORT = process.env.PORT || 5000;

mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected");
    app.listen(PORT,()=>console.log(`Server running on ${PORT}`));
})
.catch((err)=>console.error("DB error: ", err.message));
