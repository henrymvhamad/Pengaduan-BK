import { getUserByIdentifier } from "../../../../lib/actions";
import { compare } from "bcryptjs";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  pages: {
    signIn: "/login",
  },

  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        const identifier = credentials.identifier;
        const password = credentials.password;

        const user = await getUserByIdentifier(identifier);
        if (!user) return null;

        const isValid = await compare(password, user.password);
        if (!isValid) return null;

        return {
          id: user.id,
          nama: user.nama,
          role: user.role,
          foto: user.foto, 
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {

      // LOGIN pertama kali → isi token
      if (user) {
        token.id = user.id;
        token.nama = user.nama;
        token.role = user.role;
        token.foto = user.foto;
      }

      // 🔥 SOLUSI UTAMA: UPDATE SESSION SETELAH UPDATE FOTO
      if (trigger === "update") {
        token.foto = session.foto;   // update foto di JWT
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.nama = token.nama;
      session.user.role = token.role;
      session.user.foto = token.foto; // foto terbaru masuk ke session
      return session;
    },
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
