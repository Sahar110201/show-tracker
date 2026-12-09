'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../components/AuthContext';


// This page allows an existing user to sign in
export default function LoginPage() {
  const router = useRouter();
  const { checkUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');


  // Runs when the user clicks sign in
  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError('');


    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });


      const body = await res.json();


      if (!res.ok) {
        if (body.error && body.error.message) {
          setError(body.error.message);
        } else {
          setError('Could not sign in.');
        }

        setSaving(false);
        return;
      }


      // Updates the user after the login creates a session
      await checkUser();

      router.push('/watchlist');
      router.refresh();

    } catch {
      setError('Could not sign in. Is the API running?');

    } finally {
      setSaving(false);
    }
  }


  return (
    <>
      <h1>Login</h1>


      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Email
            <br />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
        </p>


        <p>
          <label>
            Password
            <br />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
        </p>


        {error && <p className="field-error">{error}</p>}


        <button type="submit" disabled={saving}>
          {saving ? 'Signing in...' : 'Sign in'}
        </button>
      </form>


      <p> Do not have an account? <Link href="/register">Register</Link> </p>
    </>
  );
}