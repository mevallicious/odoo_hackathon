import express from "express"
const app = express()
import authRouter from "./routes/app.routes.js"
import productRouter from "./routes/product.routes.js"
import cookieParser from "cookie-parser"
import sessionRouter from "./routes/session.routes.js"

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRouter)
app.use('/api/products',productRouter)
app.use("/api/session",sessionRouter)

export default app