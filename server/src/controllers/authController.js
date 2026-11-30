const {OAuth2Client} = require('google-auth-library');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const isProd = process.env.NODE_ENV === 'production';

const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: 7 *24 * 60 * 60 * 1000, //only for 7d
};

//post /api/auth/google

const googleLogin = async (req, res) => {

    try{
        const {credential} = req.body;

        if(!credential){
           return res.status(400).json({
            message:"Google credential missing"
           });
        }
    // Google se verify karo ki token asli hai aur humare app ke liye bana hai
    
    const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
    });

    const {sub,email,name, picture, email_verified} = ticket.getPayload();

    if(!email_verified){
        return res.status(401).json({
            message:"Google email is not verified"
        });
    }

    // User mila to update, nahi mila to create
    const user = await User.findOneAndUpdate(
        {googleId: sub},
        {email, name, picture},
        { returnDocument: "after", upsert: true, setDefaultsOnInsert: true }
    );


    // Apna JWT banao aur cookie me daalo
    const token = jwt.sign({id: user._id}, 
        process.env.JWT_SECRET,{
        expiresIn:"7d",
    });
    res.cookie("token", token, cookieOptions);

    res.json({user});


    }catch(err){

        console.error("Google login error: ", err.message);
        res.status(401).json({message:"Google authentication failed"});

    } 
};

// GET /api/auth/me

const getMe = (req, res) => {
    res.json({user: req.user});
};

// POST /api/auth/logout

const logout = (req, res) =>{
    const {maxAge, ...clearOptions} = cookieOptions;
    res.clearCookie("token", clearOptions);
    res.json({message:"Logged out"});
};

module.exports = {googleLogin, getMe, logout };