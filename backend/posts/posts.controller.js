const { Router } = require("express");
const PostService = require('./posts.service')
const validate = require("../middlewares/validate.middleware");
const CreatePostDto = require("./dto/create-post.dto");
const UpdatePostDto = require("./dto/update-post.dto");
const checkObjectIdInParamsMiddleware = require("../middlewares/check-object-id-in-params.middleware");


const postRouter = new Router()

postRouter.get('/', PostService.getAllPosts)
postRouter.get('/my', PostService.getMyPosts)
postRouter.post('/', validate(CreatePostDto), PostService.createPost)
postRouter.get('/:id', checkObjectIdInParamsMiddleware, PostService.getPostById)
postRouter.delete('/:id', checkObjectIdInParamsMiddleware, PostService.deletePostById)
postRouter.put('/:id', checkObjectIdInParamsMiddleware, validate(UpdatePostDto), PostService.updatePostById)

module.exports = postRouter
