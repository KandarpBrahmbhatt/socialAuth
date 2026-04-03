import express from 'express';
import connectDB from './config/db.js';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import session from 'express-session';
import dotenv from 'dotenv';
import passport from './middalware/passport.middleware.js'
// import { googleLogin } from './controller/auth.controller.js';

// facebook login
// import { Strategy as FacebookStrategy } from "passport-facebook";
// import { facebookLogin } from "./controller/auth.controller.js";
import authRouter from './routes/auth.routes.js';
dotenv.config();


const app = express();
connectDB();

app.use(express.json());

app.use(session({
    secret: "secret",
    resave: false,
    saveUninitialized: true
}));

app.use(passport.initialize());
app.use(passport.session());

//  google 
// passport.use(new GoogleStrategy(
//     {
//         clientID: process.env.CLIENT_ID,
//         clientSecret: process.env.CLIENT_SECRET,
//         callbackURL: "http://localhost:5000/auth/google/callback" //redirect after login 
//     },
//     async (accessToken, refreshToken, profile, done) => {// profile comes from Google OAuth response ,profile meaning user data
//         try {
//             const data = await googleLogin(profile);
//             done(null, data);
//         } catch (error) {
//             done(error, null);
//         }
//     }
// ));

// // facebook

// // FACEBOOK
// passport.use(new FacebookStrategy(
//     {
//         clientID: process.env.FACEBOOK_APP_ID,
//         clientSecret: process.env.FACEBOOK_APP_SECRET,
//         callbackURL: "http://localhost:5000/auth/facebook/callback",
//         profileFields: ["id", "displayName", "photos", "email"]
//     },
//     async (accessToken, refreshToken, profile, done) => {
//         try {
//             const data = await facebookLogin(profile);
//             done(null, data);
//         } catch (error) {
//             done(error, null);
//         }
//     }
// ));

// passport.serializeUser((user, done) => done(null, user));  //Store user in session 
// passport.deserializeUser((user, done) => done(null, user)); //Retrieve user from session

app.use(passport.initialize());
app.use(passport.session());

app.use("/", authRouter);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});