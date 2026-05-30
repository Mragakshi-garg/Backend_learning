import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app= express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit: "10mb"}))
app.use(express.urlencoded({extended: true, limit :"10mb"}))
app.use(express.static("public"))

app.use(cookieParser())

// Express 5 leaves req.body as undefined when no body parser matches.
// This ensures it's always at least an empty object.
app.use((req, res, next) => {
    if (req.body === undefined) {
        req.body = {};
    }
    next();
})


// routes import
import userRouter from "./routes/user.routes.js"

// routes declaration
app.use("/users", userRouter)
export {app}
