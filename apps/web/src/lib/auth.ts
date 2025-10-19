import NextAuth from 'next-auth';
import AzureAD from 'next-auth/providers/azure-ad';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    AzureAD({
      clientId: process.env.AZURE_AD_CLIENT_ID!,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET!,
      tenantId: process.env.AZURE_AD_TENANT_ID || 'common',
      authorization: {
        params: {
          scope: 'openid profile email offline_access https://graph.microsoft.com/User.Read'
        }
      }
    }),
  ],
  session: { strategy: 'jwt' },
  trustHost: true,
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, account }){
      if (account){
        token.access_token = account.access_token;
        token.expires_at = account.expires_at;
      }
      return token;
    },
    async session({ session, token }){
      (session as any).access_token = token.access_token;
      (session as any).expires_at = token.expires_at;
      return session;
    }
  }
});
