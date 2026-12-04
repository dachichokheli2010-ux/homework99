const { z } = require("zod");

const CreateUserDto = z.object({
    fullName: z
                .string('სახელი აუცილებელია')
                .min(4, 'მინიმალური ოდენაბაა 4')
                .max(40, 'მაქსიმალურია 40')
                .regex(/^[\p{L}\s]+$/u, 'სახელი უნდა შეიცავდეს მხოლოდ ასოებს'),
    email: z
            .email('არასწორი იმეილის ფორმატია')
            .min(4)
            .max(50)
})

module.exports = CreateUserDto
