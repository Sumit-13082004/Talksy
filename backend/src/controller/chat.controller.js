import { generateStreamToken } from '../lib/stream.js';

export const getStreamToken = async (req, res) => {
    try {
        // req.user is set by the protectRoute middleware
        const userId = req.user._id.toString();
        
        // Generate a Stream Chat token for this user
        const token = generateStreamToken(userId);
        
        res.status(200).json({ token });
    } catch (error) {
        console.error("getStreamToken error:", error);
        res.status(500).json({ message: "Failed to get Stream token" });
    }
};
