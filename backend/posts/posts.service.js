const postModel = require("./posts.model")
const usersModel = require("../users/users.model")

exports.getAllPosts = async (req, res) => {
    const posts = await postModel.find()
        .sort({ createdAt: -1 })
        .populate('author', 'fullName email')
    res.json(posts)
}

exports.getMyPosts = async (req, res) => {
    const posts = await postModel.find({author: req.userId})
        .sort({ createdAt: -1 })
        .populate('author', 'fullName email')
    res.json(posts)
}

exports.createPost = async (req, res) => {
    const newPost = await postModel.create({
        title: req.body.title,
        desc: req.body.desc,
        author: req.userId
    })

    await usersModel.findByIdAndUpdate(req.userId, {
        $push: {posts: newPost._id}
    })

    await newPost.populate('author', 'fullName email')
    res.status(201).json(newPost)
}

exports.getPostById =  async (req, res) => {
    const post = await postModel.findById(req.params.id)
        .populate('author', 'fullName email')
    if(!post){
        return res.status(404).json({success: false, message: "post not found"})
    }
    res.json(post)
}

// only the author can delete their own post
exports.deletePostById =  async (req, res) => {
    const post = await postModel.findById(req.params.id)
    if(!post){
        return res.status(404).json({success: false, message: "post not found"})
    }
    if(!post.author.equals(req.userId)){
        return res.status(403).json({success: false, message: "you can only delete your own posts"})
    }

    await postModel.findByIdAndDelete(post._id)
    await usersModel.findByIdAndUpdate(post.author, {
        $pull: {posts: post._id}
    })
    res.json(post)
}

// only the author can update their own post
exports.updatePostById =  async (req, res) => {
    const post = await postModel.findById(req.params.id)
    if(!post){
        return res.status(404).json({success: false, message: "post not found"})
    }
    if(!post.author.equals(req.userId)){
        return res.status(403).json({success: false, message: "you can only update your own posts"})
    }

    const updated = await postModel.findByIdAndUpdate(post._id, req.body, {new: true})
        .populate('author', 'fullName email')
    res.json(updated)
}
