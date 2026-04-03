import dotenv from "dotenv";
dotenv.config();

import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as FacebookStrategy } from "passport-facebook";
import passport from 'passport';
import { googleLogin, facebookLogin } from "../controller/auth.controller.js";

// GOOGLE STRATEGY
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      callbackURL: "http://localhost:5000/auth/google/callback"
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const data = await googleLogin(profile);
        done(null, data);
      } catch (error) {
        done(error, null);
      }
    }
  )
);


// FACEBOOK STRATEGY
passport.use(
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: "http://localhost:5000/auth/facebook/callback",
      profileFields: ["id", "displayName", "photos", "email"]
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const data = await facebookLogin(profile);
        done(null, data);
      } catch (error) {
        done(error, null);
      }
    }
  )
);


// serialize
passport.serializeUser((user, done) => done(null, user));

// deserialize
passport.deserializeUser((user, done) => done(null, user));

export default passport;