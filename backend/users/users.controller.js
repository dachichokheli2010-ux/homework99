const { Router } = require("express");
const UsersService = require('./users.service');
const validate = require("../middlewares/validate.middleware");
const UpdateUserDto = require("./dto/update-user.dto");
const checkObjectIdInParamsMiddleware = require("../middlewares/check-object-id-in-params.middleware");


const userRouter = new Router()

userRouter.get('/', UsersService.getAllUsers)
userRouter.get('/:id', checkObjectIdInParamsMiddleware, UsersService.getUserById)
userRouter.delete('/:id',checkObjectIdInParamsMiddleware, UsersService.deleteUserById)
userRouter.put('/:id',checkObjectIdInParamsMiddleware, validate(UpdateUserDto), UsersService.updateUserById)

module.exports = userRouter