import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createMeeting,getMeetingStats,getUserSession,getUserSessionDetails,getMeeting } from '../controllers/meetingController.js';

const meetingRouter = express.Router();


meetingRouter.post('/', protect,createMeeting);
meetingRouter.get('/stats', protect,getMeetingStats);
meetingRouter.get('/sessions', protect,getUserSession);
meetingRouter.get('/sessions/:id', protect,getUserSessionDetails);
meetingRouter.get('/:meetingId', protect,getMeeting);

export default meetingRouter;



