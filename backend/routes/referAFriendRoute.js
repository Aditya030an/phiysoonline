import express from 'express';
import authUser from '../middleware/auth.js';
import createReferAFriend   from '../controllers/referAFriendController.js';

const referAFriendRouter    = express.Router();
// Route to create a new appointment
referAFriendRouter.post("/createReferAFriend" ,authUser, createReferAFriend);



export default referAFriendRouter;