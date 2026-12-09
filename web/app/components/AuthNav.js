'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthContext';

// Shows login or register links when nobody is signed in, if logged in shows the user's email and a Logout button when someone is signed in
export default function AuthNav() {
  const router = useRouter();
  const { user, loading, checkUser } = useAuth();

  // Do not show the auth links until the session check is finished
  if (loading) {
    return null;
  }


  // When nobody is signed in, show Login and Register
  if (!user) {
    return (
      <>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </>
    );
  }


  // Runs when the user clicks Logout
  async function handleLogout() {
    try {
      const res = await fetch('/api/auth/logout', {
        method: 'POST',
      });


      if (!res.ok) {
        throw new Error('Could not log out');
      }


      // Updates the user after the session has ended
      await checkUser();
      router.push('/');
      router.refresh();

    } catch (error) {
      console.error(error);
    }
  }


  return (
    <>
      <span>{user.email}</span>
      <button type="button" onClick={handleLogout}>
        Logout
      </button>
    </>
  );
}