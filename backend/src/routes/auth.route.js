import express from 'express';
import { signin, signout, signup, onboard } from '../controller/auth.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.post('/signout', signout);

router.post("/onboarding", protectRoute, onboard);

router.get('/me', protectRoute, (req, res) => {
    if (req.user) {
        // exclude password field just in case
        // "toObject()" is a Mongoose method that converts a Mongoose document into a plain JavaScript object.
        // This is useful because Mongoose documents have extra methods and properties, and we typically want to send plain objects in API responses.
        // We check if req.user has this method (if it's a Mongoose document), and call it if present; otherwise, just use req.user (already a plain object).
        const userObj = req.user.toObject ? req.user.toObject() : req.user;
        const { password, ...rest } = userObj; // "rest" is the user info without password
        return res.status(200).json({ loggedIn: true, user: rest });
    } else {
        return res.status(401).json({ loggedIn: false, user: null, message: "Not authenticated" });
    }
});

export default router;