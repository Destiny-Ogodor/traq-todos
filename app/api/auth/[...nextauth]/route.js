import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import User from "../../../../models/user";
import { connectToDB } from "../../../../utils/database";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    // 🔹 Called whenever JWT is created/updated
    async jwt({ token, user, trigger, session }) {
      // On first login, attach user info
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.picture = user.image;
      }

      // On session.update() calls
      if (trigger === "update" && session?.name) {
        token.name = session.name;
      }

      return token;
    },

    // 🔹 Called whenever session is checked/created
    async session({ session, token }) {
      await connectToDB();
      const sessionUser = await User.findOne({ email: session.user.email });

      if (sessionUser) {
        session.user.id = sessionUser._id.toString();
        session.user.createdAt = sessionUser.createdAt;
        session.user.name = token.name || sessionUser.username; // ✅ sync updated name
        session.user.image = token.picture || sessionUser.image;
      }

      return session;
    },

    // 🔹 On sign in
    async signIn({ profile }) {
      try {
        await connectToDB();

        const userExists = await User.findOne({ email: profile.email });

        if (!userExists) {
          await User.create({
            email: profile.email,
            username: profile.name.replace(/\s/g, "").toLowerCase(),
            image: profile.picture,
          });
        }

        return true;
      } catch (error) {
        console.error("Sign in error:", error);
        return false;
      }
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
