const { Router } = require("express");
const AuthService = require('./auth.service');
const validate = require("../middlewares/validate.middleware");
const signUpDto = require("./dto/sign-up.dto");
const signInDto = require("./dto/sign-in.dto");
const isAuthMiddleware = require("../middlewares/is-auth.middleware");


const authRouter = new Router()

authRouter.post('/sign-up', validate(signUpDto), AuthService.signUp)
authRouter.post('/sign-in', validate(signInDto), AuthService.signIn)
authRouter.get('/current-user', isAuthMiddleware, AuthService.getCurrentUser)

module.exports = authRouter