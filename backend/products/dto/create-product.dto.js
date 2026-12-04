const { z } = require("zod");

const CreateProductDto = z.object({
    name: z
            .string('სახელი აუცილებელია')
            .trim()
            .min(2, 'მინიმალური ოდენობაა 2')
            .max(100, 'მაქსიმალურია 100'),
    price: z
            .coerce.number('ფასი უნდა იყოს რიცხვი')
            .positive('ფასი უნდა იყოს დადებითი'),
    desc: z
            .string()
            .trim()
            .max(500, 'მაქსიმალურია 500')
            .optional()
})

module.exports = CreateProductDto
