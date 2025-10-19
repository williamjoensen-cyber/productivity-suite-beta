import React from 'react';

export const metadata = { title: 'Productivity Suite', description: 'Microsoft Login Starter' };

export default function RootLayout({ children }:{ children: React.ReactNode }){
  return (
    <html lang="en">
      <body style={{fontFamily:'system-ui', margin:0}}>
        <div style={{maxWidth:920, margin:'0 auto', padding:16}}>
          <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingBottom:12,borderBottom:'1px solid #e5e7eb'}}>
            <h1 style={{fontSize:18,fontWeight:600}}>Productivity Suite</h1>
            <nav style={{display:'flex',gap:12}}>
              <a href="/">Home</a>
              <a href="/protected">Protected</a>
              <a href="/api/auth/signin">Sign in</a>
              <a href="/api/auth/signout">Sign out</a>
            </nav>
          </header>
          <main style={{paddingTop:12}}>{children}</main>
        </div>
      </body>
    </html>
  );
}
