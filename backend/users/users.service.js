const usersModel = require("./users.model")
const postsModel = require("../posts/posts.model")
const productsModel = require("../products/products.model")

exports.getAllUsers = async (req, res) => {
    const filter = {}

    if(req.query.ageFrom){
        filter['age']= {...filter.age, '$gte': req.query.ageFrom}
    }

    if(req.query.ageTo){
        filter['age']= {...filter.age, '$lte': req.query.ageTo}
    }

    if(req.query.fullName){
        filter['fullName'] = {$regex:req.query.fullName,$options:'i'}
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1)
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 30)
    const skip = (page - 1) * limit

    const [users, total] = await Promise.all([
        usersModel.find(filter)
            .sort({ _id: 1 })
            .skip(skip)
            .limit(limit)
            .populate('posts', 'title desc createdAt')
            .populate('products', 'name price'),
        usersModel.countDocuments(filter)
    ])

    res.json({
        data: users,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    })
}

exports.getUserById =  async (req, res) => {
    const user = await usersModel.findById(req.params.id)
        .populate('posts', 'title desc createdAt')
        .populate('products', 'name price')
    if(!user){
        return res.status(404).json({success: false, message: "user not found"})
    }
    res.json(user)
}

exports.deleteUserById =  async (req, res) => {
    const user = await usersModel.findByIdAndDelete(req.params.id)
    if(!user){
        return res.status(404).json({success: false, message: "user not found"})
    }
    await postsModel.deleteMany({author: user._id})
    await productsModel.deleteMany({owner: user._id})
    res.json(user)
}

exports.updateUserById =  async (req, res) => {
    const user = await usersModel.findByIdAndUpdate(req.params.id, req.body, {new: true})
    res.json(user)
}
