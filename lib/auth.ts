import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sendEmail } from "./email";
import Document from "@/models/document.model";
import History from "@/models/history.model";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db();

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Reset your Lexora password",
        html: `
        <p>Click the link below to reset your password.</p>
        <a href="${url}">Reset Password</a>
      `,
      });
    },
  },

  user: {
    changeEmail: {
      enabled: true,
    },

    deleteUser: {
      enabled: true,
      beforeDelete: async (user) => {
        await Document.deleteMany({
          user: user.id,
        });

        await History.deleteMany({
          user: user.id,
        });
      },

      sendDeleteAccountVerification: async ({ user, url }) => {
        void sendEmail({
          to: user.email,
          subject: "Confirm your Lexora account deletion",
          html: `
          <div>
            <h1>Delete your Lexora account?</h1>
            <p>Click below to permanently delete your account.</p>
            <a href="${url}">Delete My Account</a>
            <p>If you didn't request this, ignore this email.</p>
          </div>
        `,
        }).catch((error) => {
          console.error("Could not send deletion email:", error);
        });
      },
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    expiresIn: 60 * 60,
    autoSignInAfterVerification: true,

    sendVerificationEmail: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: "Verify your Lexora email",
        html: `
          <div>
            <h1>Welcome to Lexora!</h1>
            <p>Please verify your email address.</p>
            <a href="${url}">Verify Email Address</a>
            <p>This link expires in one hour.</p>
          </div>
        `,
      }).catch((error) => {
        console.error("Could not send verification email:", error);
      });
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});
