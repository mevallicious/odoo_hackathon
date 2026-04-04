import {Router} from "express"
import multer from "multer"
import { isAdmin , identifyUser , isStaff } from "../middleware/auth.middleware.js";
import { getAllProducts,createProduct } from "../controllers/product.controller.js";
const upload = multer({ storage: multer.memoryStorage() }); 
const productRouter =Router()



/**
 * POST - api/product/add
 * @desc - to create a product
 * @route - protected
 */
productRouter.post("/add", identifyUser, isAdmin, upload.single('image'), createProduct);

/**
 * GET - api/products/
 * @desc - Fetch all active products for the POS terminal
 * @access - Private (Staff & Admin)
 */
productRouter.get("/", identifyUser, isStaff, getAllProducts);

export default productRouter
