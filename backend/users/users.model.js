const { default: mongoose } = require("mongoose");


const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        require: true
    },
    age: {
        type: Number,
    },
    email:{
        type: String,
        require: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        require: true,
        select: false
    },
    // one to many: one user -> many posts
    posts: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'posts',
        default: []
    },
    products: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'products',
        default: []
    }
})

module.exports = mongoose.model('users', userSchema)
