const usersModel = require('../users/users.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require('dotenv').config()

exports.signUp = async (req, res) => {
    const {email, fullName, password} = req.body
    const existUser = await usersModel.findOne({email})
    if(existUser){
        return res.status(400).json({success: false, message: "user already exists"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = await usersModel.create({
        fullName: fullName,
        email: email,
        password: hashedPassword
    })

    res.status(201).json({success: true, message: "user registed successfully"})
}



exports.signIn = async (req, res) => {
    const {email, password} = req.body
    const existUser = await usersModel.findOne({email}).select('+password')
    if(!existUser){
        return res.status(400).json({success: false, message: "Email or Password is invalid"})
    }

    const isPassEqual = await bcrypt.compare(password, existUser.password)
    if(!isPassEqual){
        return res.status(400).json({success: false, message: "Email or Password is invalid"})
    }
    
    const payload = {
        userId: existUser._id
    }

    const token = await jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "1h"})

    res.status(201).json({success: true, data: token})
}


exports.getCurrentUser = async (req, res) => {
    const user = await usersModel.findById(req.userId)
    res.json(user)
}