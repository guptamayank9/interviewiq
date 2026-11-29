const multer = require('multer');

const upload = multer({

    storage: multer.memoryStorage(),// file disk pe nahi, RAM me (buffer)
    
    //max = 5MB
    limits:{
        fileSize:5*1024*1024
    },

    fileFilter:(req, file, cb) => {
        if(file.mimetype != 'application/pdf'){
            return cb(new Error("Only PDF files are allowed"));
        }

        cb(null, true);
    }
});

// multer ke errors ko clean JSON message me badalne wala wrapper

const uploadResumeFile = (req, res, next) => {
    upload.single("resume")(req, res, (err)=> {
        if(err){
            const message = err.code === "LIMIT_FILE_SIZE" ? "File is too large (max 5 MB)":err.message;

            return res.status(400).json({message});
        }
        next();
    });
};

module.exports = {
    uploadResumeFile
};