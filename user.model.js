// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     googleId: { type: String, required: true, unique: true },
//     name: String,
//     email: String,
//     avatar: String,
// }, { timestamps: true });

// export default mongoose.model("User", userSchema);

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    socialId: {
        type: String,
        required: true
    },
    provider: {
        type: String,
        // default: "google"
    },
    displayName: String,
    email: String,
    avatar: String
}, { timestamps: true });

export default mongoose.model("User", userSchema);