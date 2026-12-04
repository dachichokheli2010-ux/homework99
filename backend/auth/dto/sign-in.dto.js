const { z } = require("zod");

const signInDto = z.object({
    email: z
            .email('არასწორი იმეილის ფორმატია')
            .min(4)
            .max(50),
    password: z
                .string('პაროლი აუცილებელია')
                .min(6, 'მინიმალური ოდენაბაა 6')
                .max(20, 'მაქსიმალურია 20')
                .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/, 'აუცილებელია 1 დიდი ასო, ერთი პატარა ასო, ერთი სპეციალური სიმბოლო და 1 რიცხვი')
    
})

module.exports = signInDto
