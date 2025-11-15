import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { getRecommendedUsers, getMyFriends, getPendingFriendRequests, sendFriendRequest, acceptFriendRequest } from '../controller/user.controller.js';

const router = express.Router();

router.use(protectRoute);

router.get('/', getRecommendedUsers);
router.get('/friends', getMyFriends);
router.get('/requests/pending', getPendingFriendRequests);
router.post('/:userId/request', sendFriendRequest);
router.post('/requests/:requesterId/accept', acceptFriendRequest);


export default router;