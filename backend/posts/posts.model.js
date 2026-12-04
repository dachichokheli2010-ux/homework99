const { default: mongoose } = require("mongoose");

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    desc: {
        type: String,
        require: true
    },
    // one to many: each post has exactly one author
    author:{
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'users'
    }
}, {timestamps: true})

module.exports = mongoose.model('posts', postSchema)
