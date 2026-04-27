import { betterAuth } from "better-auth";
import { emailOTP } from "better-auth/plugins";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { env } from "./env";
import { resend } from "./resend";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),

    socialProviders: {
        github: {
            clientId: env.AUTH_GITHUB_CLIENT_ID,
            clientSecret: env.AUTH_GITHUB_SECRET,
        },
    },

    plugins: [
        emailOTP({ 
            async sendVerificationOTP({ email, otp }) {
                const { data, error } = await resend.emails.send({
                from: 'SelenaLMS <onboarding@resend.dev>',
                to: [email],
                subject: 'SELENASLMS - Verify your email',
                html: `<p>Your OTP is <strong>${otp}</strong></p>`,
            });
            }, 
        }) 
    ]
});