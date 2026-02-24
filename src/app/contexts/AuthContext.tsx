import { createContext, useContext, useEffect, useState } from 'react';


const API_BASE = 'http://localhost:4000';

interface User {
  id: string;
  email: string;
  name?: string;
  role?: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: any; user?: User }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error?: any; user?: User }>;
  // returns user on success
  // signIn/signUp will return { error: null, user } or { error }
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to load current user from backend using token
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    fetch(`${API_BASE}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('Unauthorized');
        const data = await res.json();
        // normalize backend user shape
        const u = data.user;
        setUser({ id: u.id || u._id, email: u.email, name: u.name, role: u.role } as User);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const signIn = async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok && data.token) {
      // remove any stale local data before setting new token
      try { localStorage.clear(); } catch (e) {}
      localStorage.setItem('token', data.token);
      const u = data.user;
      const newUser = { id: u.id || u._id, email: u.email, name: u.name, role: u.role } as User;
      setUser(newUser);
      return { error: null, user: newUser };
    }
    return { error: data.error || 'Login failed' };
  };

  const signUp = async (email: string, password: string, name: string) => {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });

    let data: any;
    try {
      data = await res.json();
    } catch (err) {
      console.error("Failed to parse JSON:", err);
      return { error: "Invalid server response" };
    }

    if (res.ok && data.token) {
      try { localStorage.clear(); } catch (e) {}
      localStorage.setItem('token', data.token);
      const u = data.user;
      const newUser = { id: u.id || u._id, email: u.email, name: u.name, role: u.role } as User;
      setUser(newUser);
      return { error: null, user: newUser };
    }
    return { error: data?.error || "Registration failed" };
  };

  const signOut = async () => {
    try { localStorage.clear(); } catch (e) { localStorage.removeItem('token'); }
    setUser(null);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
