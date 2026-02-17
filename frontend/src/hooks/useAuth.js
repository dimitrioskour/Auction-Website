import { useEffect, useState } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) return;

    try {
      const payload = JSON.parse(atob(storedToken.split('.')[1]));
      setUser({
        id: payload.id,
        username: payload.username,
        email: payload.email,
        role: payload.role,
      });
      setToken(storedToken);
    } catch (err) {
      console.error("Invalid token:", err);
      localStorage.removeItem('token');
    }
  }, []);

  return { user, token };
}
