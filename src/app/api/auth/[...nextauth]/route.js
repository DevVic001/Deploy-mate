import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma"; // Prisma client

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt", // JWT sessions
  },
  callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.id = user.id; // attach user id at sign-in
    }
    return token;
  },
  async session({ session, token }) {
    session.user.id = token.id; // now safe for all requests
    return session;
  },
},
});

export { handler as GET, handler as POST };
