const CreatePostDto = require("./create-post.dto");

const UpdatePostDto = CreatePostDto
    .partial()
    .refine(data => Object.keys(data).length > 0, {
        message: 'მინიმუმ ერთი ველი უნდა გადმოეცეს'
    })

module.exports = UpdatePostDto
