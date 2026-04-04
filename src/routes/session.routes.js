import {Router} from 'express'
const sessionRouter = Router()
import { openSession,closeSession, getCurrentSession} from '../controllers/session.controller.js'
import { identifyUser, isStaff } from '../middleware/auth.middleware.js'

/**
 * POST - /api/session/open
 * @desc - to open a new session
 * @route - protected
 */

sessionRouter.post("/open",identifyUser,isStaff,openSession)

/**
 * GET - /api/session/active
 * @desc - to get the currenct session
 * @route - protected
 */

sessionRouter.get("/active",identifyUser,isStaff,getCurrentSession)

/**
 * POST - api/session/close/:id
 * @desc - to close the session 
 * @route - protected
 */

sessionRouter.post("/close/:id",identifyUser,isStaff,closeSession)

export default sessionRouter