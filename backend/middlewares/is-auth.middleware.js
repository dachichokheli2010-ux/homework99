const jwt = require('jsonwebtoken')
require('dotenv').config()

module.exports = async (req, res, next) => {
    try{
        const authorization = req.headers['authorization']
        if(!authorization){
            return res.status(401).json({success: false, error: "not authorized"})
        }

        const token = authorization.split(' ')[1]
        if(!token){
            return res.status(401).json({success: false, error: "not authorized"})
        }

        const payload = await jwt.verify(token, process.env.JWT_SECRET)
        req.userId = payload.userId

        next()
    }catch(e){
        return res.status(401).json({success: false, error: "not authorized"})
    }
}