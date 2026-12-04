const productModel = require("./products.model")
const usersModel = require("../users/users.model")

exports.getAllProducts = async (req, res) => {
    const products = await productModel.find()
        .sort({ createdAt: -1 })
        .populate('owner', 'fullName email')
    res.json(products)
}

exports.createProduct = async (req, res) => {
    const newProduct = await productModel.create({
        ...req.body,
        owner: req.userId
    })

    await usersModel.findByIdAndUpdate(req.userId, {
        $push: {products: newProduct._id}
    })

    await newProduct.populate('owner', 'fullName email')
    res.status(201).json(newProduct)
}

exports.getProductById = async (req, res) => {
    const product = await productModel.findById(req.params.id)
        .populate('owner', 'fullName email')
    if(!product){
        return res.status(404).json({success: false, message: "product not found"})
    }
    res.json(product)
}

exports.deleteProductById = async (req, res) => {
    const product = await productModel.findById(req.params.id)
    if(!product){
        return res.status(404).json({success: false, message: "product not found"})
    }
    if(!product.owner.equals(req.userId)){
        return res.status(403).json({success: false, message: "you can only delete your own products"})
    }

    await productModel.findByIdAndDelete(product._id)
    await usersModel.findByIdAndUpdate(product.owner, {
        $pull: {products: product._id}
    })
    res.json(product)
}

exports.updateProductById = async (req, res) => {
    const product = await productModel.findById(req.params.id)
    if(!product){
        return res.status(404).json({success: false, message: "product not found"})
    }
    if(!product.owner.equals(req.userId)){
        return res.status(403).json({success: false, message: "you can only update your own products"})
    }

    const updated = await productModel.findByIdAndUpdate(product._id, req.body, {new: true})
        .populate('owner', 'fullName email')
    res.json(updated)
}
