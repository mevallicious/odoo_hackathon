import {Router} from "express"
import multer from "multer"
import { isAdmin , identifyUser } from "../middleware/auth.middleware.js";
import { createProduct } from "../controllers/product.controller.js";
const upload = multer({ storage: multer.memoryStorage() }); 
const productRouter =Router()



/**
 * POST - api/product/add
 * @desc - to create a product
 * @route - protected
 */
productRouter.post("/add", identifyUser, isAdmin, upload.single('image'), createProduct);

export default productRouter
