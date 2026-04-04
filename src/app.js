import express from "express"
const app = express()
import authRouter from "./routes/app.routes.js"
import productRouter from "./routes/product.routes.js"
import cookieParser from "cookie-parser"
import sessionRouter from "./routes/session.routes.js"
import orderRouter from "./routes/order.routes.js"
import floorRouter from "./routes/floor.routes.js"

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRouter)
app.use('/api/products',productRouter)
app.use("/api/session",sessionRouter)
app.use("/api/orders",orderRouter)
app.use("/api/floors",floorRouter)

export default app