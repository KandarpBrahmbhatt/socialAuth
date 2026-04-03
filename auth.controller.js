// import User from "../models/user.model.js";
// import jwt from "jsonwebtoken";

// export const googleLogin = async (profile) => {
//     try {
//         const { id, displayName, emails, photos } = profile;

//         // Match the fields defined in the shared social-auth schema.
//         let user = await User.findOne({ socialId: id, provider: "google" });

//         if (!user) {
//             user = await User.create({
//                 socialId: id,
//                 provider: "google",
//                 displayName,
//                 email: emails?.[0]?.value || ""
//             });
//         }

//         const token = jwt.sign(
//             { id: user._id, name: user.displayName, email: user.email },
//             process.env.JWT_SECRET,
//             { expiresIn: "7d" }
//         );

//         return { user, token };
//     } catch (error) {
//         throw error;
//     }
// };



import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const googleLogin = async (profile) => {
    try {
        const { id, displayName, emails, photos } = profile; //profile comes from Google OAuth response

        let user = await User.findOne({
            socialId: id, //Save Google user id
            provider: "google" //save login provider
        });

        // create if not exists
        if (!user) {
            user = await User.create({
                socialId: id,
                provider: "google",
                displayName: displayName,
                email: emails?.[0]?.value, //Get first email from array ?. prevents crash if email missing
                avatar: photos?.[0]?.value
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return { user, token };

    } catch (error) {
        throw error;
    }
};

export const facebookLogin = async(profile)=>{
   try {
        const { id, displayName, emails, photos } = profile; //profile comes from Google OAuth response

        let user = await User.findOne({
            socialId: id, //Save facebook user id
            provider: "facebook" //save login provider
        });

        // create if not exists
        if (!user) {
            user = await User.create({
                socialId: id,
                provider: "facebook",
                displayName: displayName,
                email: emails?.[0]?.value, //Get first email from array ?. prevents crash if email missing
                avatar: photos?.[0]?.value
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return { user, token };

    } catch (error) {
        throw error;
    }
}