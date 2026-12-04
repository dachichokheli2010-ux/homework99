const { z } = require("zod");

const CreatePostDto = z.object({
    title: z
            .string('სათაური აუცილებელია')
            .trim()
            .min(3, 'მინიმალური ოდენობაა 3')
            .max(100, 'მაქსიმალურია 100'),
    desc: z
            .string('აღწერა აუცილებელია')
            .trim()
            .min(5, 'მინიმალური ოდენობაა 5')
            .max(1000, 'მაქსიმალურია 1000')
})

module.exports = CreatePostDto
