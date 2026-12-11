import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { createLexoraEmail, sendEmail } from "./email";
import Document from "@/models/document.model";
import History from "@/models/history.model";
import { waitUntil } from "@vercel/functions";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db();

export const auth = betterAuth({
  advanced: {
    backgroundTasks: {
      handler: waitUntil,
    },
  },
  baseURL: process.env.BETTER_AUTH_URL,
  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      const email = createLexoraEmail({
        preheader: "Let’s get you back into your Lexora account.",
        title: "Let’s reset your password",
        message:
          "We received a request to reset the password for your Lexora account. Use the link below to choose a new one.",
        actionLabel: "Choose a new password",
        actionUrl: url,
        note: "If you didn’t ask to reset your password, you can safely ignore this email. Your current password will stay the same.",
      });

      await sendEmail({
        to: user.email,
        subject: "Let’s get you back into Lexora",
        ...email,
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
        const email = createLexoraEmail({
          preheader: "Confirm your request to delete your Lexora account.",
          title: "Confirm account deletion",
          message:
            "We’re sorry to see you go. To permanently delete your Lexora account, confirm your request using the button below. Your saved documents and writing history will also be removed.",
          actionLabel: "Confirm account deletion",
          actionUrl: url,
          note: "If you didn’t request this, you can safely ignore this email. Your account will remain active.",
        });

        void sendEmail({
          to: user.email,
          subject: "Your Lexora account deletion request",
          ...email,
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
      const email = createLexoraEmail({
        preheader: "One quick step to get started with Lexora.",
        title: "Welcome to Lexora",
        message:
          "You’re one small step away from a clearer writing workspace. Verify your email address to finish setting up your account.",
        actionLabel: "Verify my email",
        actionUrl: url,
        note: "This verification link expires in one hour. If you didn’t create a Lexora account, you can ignore this email.",
      });

      void sendEmail({
        to: user.email,
        subject: "Welcome to Lexora — one quick step to get started",
        ...email,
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
