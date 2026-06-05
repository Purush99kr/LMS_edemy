import express from 'express'
import { updateRoleToEducator } from '../controllers/educatorController'
import { requireAuth } from '../middleware/auth.js';

const educatorRouter = express.Router()

//add educator role
educatorRouter.get('/update-role', requireAuth, updateRoleToEducator)

export default educatorRouter;