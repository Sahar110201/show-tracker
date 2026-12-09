'use client';
import { createContext, useContext, useEffect, useState } from 'react';

// This stores the signed-in user so every page can use the same account information
const AuthContext = createContext({
  user: null,
  loading: true,
  checkUser: () => {},
});


// This goes around the app in the root layout so the signed-in user is shared between pages
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  // This asks the API who is currently signed in
  async function checkUser() {
    try {
      const res = await fetch('/api/auth/me', {
        cache: 'no-store',
      });


      // A 401 means nobody is signed in
      if (res.status === 401) {
        setUser(null);
        setLoading(false);
        return;
      }


      if (!res.ok) {
        throw new Error('Could not check the signed-in user');
      }


      const foundUser = await res.json();

      setUser(foundUser);

    } catch {
      setUser(null);

    } finally {
      setLoading(false);
    }
  }


  // Check the session when the app first loads
  useEffect(() => {
    checkUser();
  }, []);


  return (
    <AuthContext.Provider value={{ user, loading, checkUser }}>
      {children}
    </AuthContext.Provider>
  );
}


// A short way for pages and components to get the user
export function useAuth() {
  return useContext(AuthContext);
}