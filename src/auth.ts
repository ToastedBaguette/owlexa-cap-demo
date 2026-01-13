import NextAuth from "next-auth";
import Keycloak from "next-auth/providers/keycloak";
import keycloakService from "@/app/services/keycloak";

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  providers: [Keycloak],
  callbacks: {
    async jwt({ token, account }) {
      const todayTimeStamp = Math.floor(Date.now() / 1000);
      if (account) {
        token.access_token = account.access_token;
        token.id_token = account.id_token;
        token.expired_at = account.expires_at;
        token.refresh_token = account.refresh_token;
        return token;
      } else if (todayTimeStamp < token.expired_at) {
        return token;
      } else {
        console.log("Token has expired will refresh");
        try {
          const refreshedToken = await keycloakService.refreshToken(
            token.refresh_token,
          );
          console.log("Token is refreshed");
          return refreshedToken;
        } catch (error) {
          console.error("Error refreshing access token ", error);
          return { ...token, error: "RefreshAccessTokenError" };
        }
      }
    },
    async session({ session, token }) {
      session.access_token = token.access_token;
      session.id_token = token.id;
      return session;
    },
  },
  secret: process.env.AUTH_SECRET,
});
