const CreateUserDto = require("./create-user.dto");

const UpdateUserDto = CreateUserDto
    .partial()
    .refine(data => Object.keys(data).length > 0, {
        message: 'მინიმუმ ერთი ველი უნდა გადმოეცეს'
    })

module.exports = UpdateUserDto
