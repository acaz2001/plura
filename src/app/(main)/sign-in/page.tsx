import { SignIn, SignUp } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div style={{ display:'flex', justifyContent:'center', padding:'40px' }}>
      <div>Sign in page</div>
      <SignUp></SignUp>
      <SignIn
        // ovo je opciono, možeš i bez props-a
        appearance={{ elements: { formButtonPrimary: 'bg-black' } }}
        // routing="path" je podrazumevano u App Router-u
      />
    </div>
  );
}
