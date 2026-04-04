import { Router } from "express";
const floorRouter = Router();
import { createFloor, createTable, getFullLayout } from "../controllers/floor.controller.js";
import { identifyUser, isAdmin, isStaff } from "../middleware/auth.middleware.js";

/**
 * POST - /api/floors/add-floor
 * @desc - Admin only: Create a new floor 
 */
floorRouter.post("/add-floor", identifyUser, isAdmin, createFloor);

/**
 * POST - /api/floors/add-table
 * @desc - Admin only: Add a table to a specific floor
 */
floorRouter.post("/add-table", identifyUser, isAdmin, createTable);

/**
 * GET - /api/floors/layout
 * @desc - Staff/Admin: Fetch all floors with their tables 
 */
floorRouter.get("/layout", identifyUser, isStaff, getFullLayout);

export default floorRouter;