import User from "../models/User.js";

/**
 * Controller to get recommended users who the current user might want to connect with.
 * For now, it returns all users except the current user and their existing friends.
 * In the future, this can be improved with smarter algorithms.
 */
export const getRecommendedUsers = async (req, res) => {
    try {
        const myId = req.user._id;

        // Optionally, fetch IDs of friends to exclude them from recommendations
        // Assuming User model has a 'friends' array of user ObjectIds
        const me = await User.findById(myId).select("friends sentRequests");
        const excludeIds = [myId];
        if (me && Array.isArray(me.friends) && me.friends.length > 0) {
            excludeIds.push(...me.friends);
        }
        // if (Array.isArray(me.sentRequests) && me.sentRequests.length > 0) {
        //     excludeIds.push(...me.sentRequests);
        // }

        // Find users who are not me and not already my friends
        const recommendedUsers = await User.find({
            _id: { $nin: excludeIds },
            isOnboarded: true,
        })
        .select("-password -email -friends -friendRequests -sentRequests") // Don't send sensitive fields or internal lists by default
        .limit(20); // Limit number of recommendations

        res.status(200).json({ users: recommendedUsers });
    } catch (error) {
        console.error("getRecommendedUsers error:", error);
        res.status(500).json({ message: "Failed to get recommended users" });
    }
};

export const getMyFriends = async (req, res) => {
    try {
        const myId = req.user._id;

        // Fetch the user along with their friends' info (excluding sensitive fields like password, email)
        const me = await User.findById(myId)
            .populate({
                path: "friends",
                select: "-password -email -friends -friendRequests -sentRequests" // you can select fields to return (no password/email/internal lists)
            })
            .select("friends");

        if (!me) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ friends: me.friends || [] });
    } catch (error) {
        console.error("getMyFriends error:", error);
        res.status(500).json({ message: "Failed to get friends" });
    }
}

export const getPendingFriendRequests = async (req, res) => {
    try {
        const myId = req.user._id;

        const me = await User.findById(myId)
            .populate({
                path: "friendRequests",
                select: "-password -email -friends -friendRequests -sentRequests"
            })
            .select("friendRequests");

        if (!me) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ friendRequests: me.friendRequests || [] });
    } catch (error) {
        console.error("getPendingFriendRequests error:", error);
        res.status(500).json({ message: "Failed to get friend requests" });
    }
};

export const sendFriendRequest = async (req, res) => {
    try {
        const myId = req.user._id.toString();
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({ message: "Target user id is required" });
        }

        if (myId === userId) {
            return res.status(400).json({ message: "You cannot send a friend request to yourself" });
        }

        const [me, targetUser] = await Promise.all([
            User.findById(myId).select("friends sentRequests"),
            User.findById(userId).select("friends friendRequests"),
        ]);

        if (!me) {
            return res.status(404).json({ message: "User not found" });
        }

        if (!targetUser) {
            return res.status(404).json({ message: "Target user not found" });
        }

        const alreadyFriends = me.friends?.some((friendId) => friendId.toString() === userId)
            || targetUser.friends?.some((friendId) => friendId.toString() === myId);

        if (alreadyFriends) {
            return res.status(400).json({ message: "You are already friends with this user" });
        }

        const alreadyRequested = me.sentRequests?.some((requestId) => requestId.toString() === userId)
            || targetUser.friendRequests?.some((requestId) => requestId.toString() === myId);

        if (alreadyRequested) {
            return res.status(400).json({ message: "Friend request already sent" });
        }

        await Promise.all([
            User.findByIdAndUpdate(myId, { $addToSet: { sentRequests: userId } }),
            User.findByIdAndUpdate(userId, { $addToSet: { friendRequests: myId } }),
        ]);

        res.status(200).json({ message: "Friend request sent" });
    } catch (error) {
        console.error("sendFriendRequest error:", error);
        res.status(500).json({ message: "Failed to send friend request" });
    }
};

export const acceptFriendRequest = async (req, res) => {
    try {
        const myId = req.user._id.toString();
        const { requesterId } = req.params;

        if (!requesterId) {
            return res.status(400).json({ message: "Requester id is required" });
        }

        const [me, requester] = await Promise.all([
            User.findById(myId).select("friendRequests friends"),
            User.findById(requesterId).select("sentRequests friends"),
        ]);

        if (!me) {
            return res.status(404).json({ message: "User not found" });
        }

        if (!requester) {
            return res.status(404).json({ message: "Requester not found" });
        }

        const hasRequest = me.friendRequests?.some((id) => id.toString() === requesterId);
        if (!hasRequest) {
            return res.status(400).json({ message: "No pending friend request from this user" });
        }

        await Promise.all([
            User.findByIdAndUpdate(myId, {
                $pull: { friendRequests: requesterId },  // remove from pending requests
                $addToSet: { friends: requesterId },    // add as friend (avoid duplicates)
            }),
            User.findByIdAndUpdate(requesterId, {
                $pull: { sentRequests: myId },          // remove from sent requests
                $addToSet: { friends: myId },           // add as friend (avoid duplicates)
            }),
        ]);

        res.status(200).json({ message: "Friend request accepted" });
    } catch (error) {
        console.error("acceptFriendRequest error:", error);
        res.status(500).json({ message: "Failed to accept friend request" });
    }
};
