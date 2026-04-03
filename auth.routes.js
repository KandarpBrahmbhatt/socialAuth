import express from "express";
import passport from "passport";

const authRouter = express.Router();

// Show login links
authRouter.get("/", (req, res) => {
    res.send(`
        <a href="/auth/google">Login with Google</a><br/>
        <a href="/auth/facebook">Login with Facebook</a>
    `);
});


// GOOGLE LOGIN
authRouter.get(
    "/auth/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);

// GOOGLE CALLBACK
authRouter.get(
    "/auth/google/callback",
    passport.authenticate("google", { session: false }),
    (req, res) => {
        res.json({
            message: "Google login success",
            user: req.user.user,
            token: req.user.token
        });
    }
);


// FACEBOOK LOGIN
authRouter.get(
    "/auth/facebook",
    passport.authenticate("facebook", { scope: ["email"] })
);

// FACEBOOK CALLBACK
authRouter.get(
    "/auth/facebook/callback",
    passport.authenticate("facebook", { session: false }),
    (req, res) => {
        res.json({
            message: "Facebook login success",
            user: req.user.user,
            token: req.user.token
        });
    }
);

export default authRouter;