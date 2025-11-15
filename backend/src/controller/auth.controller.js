import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { upsertStreamUser } from '../lib/stream.js';

export const signup = async (req, res) => {
    try {
        const { email, password, fullName } = req.body;

        if (!email || !password || !fullName) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const randomNumber = Math.floor(Math.random() * 100) + 1;
        const userAvatar = `https://avatar.iran.liara.run/public/${randomNumber}.png`;

        const user = new User({
            email,
            fullName,
            password,
            profilePic: userAvatar
        });
        const newUser = await user.save();
        // Create/Update corresponding user in Stream Chat (non-blocking failure)
        try {
            await upsertStreamUser({
                id: newUser._id.toString(),
                name: newUser.fullName,
                image: newUser.profilePic,
                email: newUser.email,
            });
            console.log(`Stream user created for ${newUser._id}`);
        } catch (error) {
            console.error("Failed to create Stream user during signup:", error?.message || error);
        }

        const payload = {
            userId: newUser._id,
            email: newUser.email,
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
            expiresIn: "7d"
        });
        res.cookie("jwt", token, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
        });

        res.status(201).json({ success: true, user: newUser });
    } catch (error) {
        console.error("Error in signup controller", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}
export const signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const currentUser = await User.findOne({ email });
        if (!currentUser) {
            return res.status(404).json({ message: "Invalid email or password" });
        }

        const isPasswordCorrect = await currentUser.matchPassword(password);
        if (!isPasswordCorrect) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const payload = {
            userId: currentUser._id,
            email: currentUser.email,
        }
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
            expiresIn: "7d",
        });

        res.cookie("jwt", token, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
        });
        res.status(200).json({ success: true, currentUser })
    } catch (error) {
        console.error("Error in login controller", error.message);
        res.staus(500).json({ message: "Internal Server error" });
    }
}
export const signout = async (req, res) => {
    try {
        res.clearCookie("jwt", {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
        });

        return res.status(200).json({ message: "Signed out successfully" });
    } catch (error) {
        console.error("Signout error:", error);
        return res.status(500).json({ message: "Server error during signout" });
    }
}
export const onboard = async (req, res) => {
    try {
        const userId = req.user._id;

        const { fullName, bio, nativeLanguage, learningLanguage, location } = req.body;

        const missingFields = [];
        if (!fullName) missingFields.push("fullName");
        if (!bio) missingFields.push("bio");
        if (!nativeLanguage) missingFields.push("nativeLanguage");
        if (!learningLanguage) missingFields.push("learningLanguage");
        if (!location) missingFields.push("location");

        if (missingFields.length > 0) {
            return res.status(400).json({ 
                message: `Missing required field(s): ${missingFields.join(", ")}`,
                missingFields
            });
        }

        // Update user profile
        // Update the user's profile details in the database using their ID.
        // - The 'findByIdAndUpdate' method searches for a user by their ID (userId)
        //   and updates the specified fields with the new data from the onboarding form.
        // - The 'new: true' option ensures that the returned value is the updated user document.
        // - 'runValidators: true' ensures that all schema validations are enforced during this update.
        // - We also exclude the 'password' field from the returned user data for security reasons.
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                fullName,
                bio,
                nativeLanguage,
                learningLanguage,
                location,
                isOnboarded: true
            },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        // Try to update the corresponding Stream user with updated profile information (non-blocking)
        try {
            await upsertStreamUser({
                id: updatedUser._id.toString(),
                name: updatedUser.fullName,
                image: updatedUser.profilePic,
                email: updatedUser.email,
            });
            console.log(`Stream user updated for ${updatedUser._id}`);
        } catch (error) {
            console.error("Failed to update Stream user during onboarding:", error?.message || error);
        }

        return res.status(200).json({ success: true, user: updatedUser });
    } catch (error) {
        console.error("Onboarding error", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}