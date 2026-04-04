import express from "express"
const app = express()
import authRouter from "./routes/app.routes.js"
import productRouter from "./routes/product.routes.js"
import cookieParser from "cookie-parser"

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRouter)
app.use('/api/products',productRouter)

export default app