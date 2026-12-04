const { Router } = require("express");
const ProductService = require('./products.service')
const validate = require("../middlewares/validate.middleware");
const CreateProductDto = require("./dto/create-product.dto");
const UpdateProductDto = require("./dto/update-product.dto");
const checkObjectIdInParamsMiddleware = require("../middlewares/check-object-id-in-params.middleware");


const productRouter = new Router()

productRouter.get('/', ProductService.getAllProducts)
productRouter.post('/', validate(CreateProductDto), ProductService.createProduct)
productRouter.get('/:id', checkObjectIdInParamsMiddleware, ProductService.getProductById)
productRouter.delete('/:id', checkObjectIdInParamsMiddleware, ProductService.deleteProductById)
productRouter.put('/:id', checkObjectIdInParamsMiddleware, validate(UpdateProductDto), ProductService.updateProductById)

module.exports = productRouter
