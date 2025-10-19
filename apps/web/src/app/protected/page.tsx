import { auth } from '@/lib/auth';

export default async function Protected(){
  const session = await auth();
  if (!session){
    return <div>Not signed in. <a href="/api/auth/signin">Sign in</a></div>;
  }
  return (
    <div style={{background:'#fff', border:'1px solid #e5e7eb', borderRadius:8, padding:16}}>
      <h2 style={{fontSize:16, fontWeight:600}}>Protected</h2>
      <pre style={{fontSize:12, whiteSpace:'pre-wrap'}}>{JSON.stringify(session, null, 2)}</pre>
      <p>Access token is present in the session for delegated Graph calls.</p>
    </div>
  );
}
