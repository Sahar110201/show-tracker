'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../components/AuthContext';


// This page allows a new user to create an account
export default function RegisterPage() {
  const router = useRouter();
  const { checkUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');


  // Runs when the user clicks register
  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');


    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });


      const body = await res.json();


      if (!res.ok) {
        // Shows the first field error returned by the API
        if (body.error && body.error.details) {
          const messages = Object.values(body.error.details);

          if (messages.length > 0) {
            setError(messages[0]);
          } else {
            setError('Could not create account.');
          }
        } else if (body.error && body.error.message) {
          setError(body.error.message);
        } else {
          setError('Could not create account.');
        }

        setSaving(false);
        return;
      }


      // Register also signs the new user in
      await checkUser();
      router.push('/watchlist');
      router.refresh();

    } catch {
      setError('Could not create account. Is the API working?');

    } finally {
      setSaving(false);
    }
  }


  return (
    <>
      <h1>Register</h1>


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
              minLength="8"
              required
            />
          </label>
        </p>


        {error && <p className="field-error">{error}</p>}
        <button type="submit" disabled={saving}> {saving ? 'Creating account...' : 'Register'}</button>
      </form>


      <p>Already have an account? <Link href="/login">Login</Link></p>
    </>
  );
}