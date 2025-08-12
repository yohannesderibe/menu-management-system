// // src/context/AuthContext.tsx
// import {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   } from 'react';
// import authApi from '../api/auth';
// import type {ReactNode} from 'react';

// interface User {
//   email?: string;
//   name?: string;
//   id?: string;
//   role?: string;
// }

// interface AuthContextType {
//   user: User | null;
//   token: string | null;
//   login: (email: string, password: string) => Promise<void>;
//   logout: () => void;
//   loading: boolean;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [token, setToken] = useState<string | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);

//   // ✅ Load from localStorage on first mount
//   useEffect(() => {
//     const storedUser = localStorage.getItem('user');
//     const storedToken = localStorage.getItem('authToken');

//     if (storedUser && storedToken) {
//       try {
//         const parsedUser: User = JSON.parse(storedUser);
//         setUser(parsedUser);
//         setToken(storedToken);
//         console.log('✅ Auth loaded from localStorage:', parsedUser);
//       } catch (err) {
//         console.error('❌ Failed to parse stored user:', err);
//         localStorage.removeItem('user');
//         localStorage.removeItem('authToken');
//         logout();
//       }
//     }
//     setLoading(false);
//   }, []);

//   const login = async (email: string, password: string) => {
//     setLoading(true);
//     try {
//       const response = await authApi.login(email, password);
//       setUser(response.user);
//       setToken(response.token);
//       localStorage.setItem('user', JSON.stringify(response.user));
//       localStorage.setItem('authToken', response.token);
//       console.log('✅ Auth saved to localStorage:', response.user);
//     } catch (err) {
//       console.error('❌ Login failed:', err);
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     setToken(null);
//     localStorage.removeItem('user');
//     localStorage.removeItem('authToken');
//     console.log('🚪 Logged out');
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context)
//     throw new Error('useAuth must be used within an AuthProvider');
//   return context;
// };
// 
// src/context/AuthContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';
import authApi from '../api/auth';
import type { ReactNode } from 'react';

interface User {
  email?: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true); // ✅ Default to true

  // ✅ Load from localStorage on mount (page refresh)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('authToken');

    if (storedUser && storedToken) {
      try {
        const parsedUser: User = JSON.parse(storedUser);
        setUser(parsedUser);
        setToken(storedToken);
        console.log('✅ Auth loaded from localStorage:', parsedUser);
      } catch (err) {
        console.error('❌ Failed to parse stored user:', err);
        logout(); // clear invalid local data
      }
    }

    setLoading(false); // ✅ Only set false after localStorage check
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await authApi.login(email, password);
      setUser(response.user);
      setToken(response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      localStorage.setItem('authToken', response.token);
      console.log('✅ Auth saved to localStorage:', response.user);
    } catch (err) {
      console.error('❌ Login failed:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
    console.log('🚪 Logged out');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error('useAuth must be used within an AuthProvider');
  return context;
};