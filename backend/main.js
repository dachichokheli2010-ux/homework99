const express = require('express')
const cors = require('cors')
require('dotenv').config()
const db = require('./config/db')
const userRouter = require('./users/users.controller')
const postRouter = require('./posts/posts.controller')
const productRouter = require('./products/products.controller')
const authRouter = require('./auth/auth.controller')
const isAuthMiddleware = require('./middlewares/is-auth.middleware')
const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.use('/auth', authRouter)
app.use('/users', userRouter)
app.use('/posts', isAuthMiddleware, postRouter)
app.use('/products', isAuthMiddleware, productRouter)

const PORT = process.env.PORT || 3000

db().then(() => {
    app.listen(PORT, () => {
        console.log(`server running on http://localhost:${PORT}`)
    })
})
