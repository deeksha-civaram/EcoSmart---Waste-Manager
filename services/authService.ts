
import { User, UserRole } from '../types';

const USERS_KEY = 'ecosmart_users';
const SESSION_KEY = 'ecosmart_session';

// Helper to simulate password hashing (basic Base64 for demo purposes)
const hashPassword = (password: string) => btoa(password);

export const authService = {
  register: (name: string, email: string, password: string, role: UserRole): User => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    if (users.find((u: any) => u.email === email)) {
      throw new Error('User with this email already exists');
    }

    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password: hashPassword(password),
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword as User;
  },

  login: (email: string, password: string): User => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const user = users.find((u: any) => u.email === email && u.password === hashPassword(password));

    if (!user) {
      throw new Error('Invalid email or password');
    }

    const { password: _, ...userWithoutPassword } = user;
    const sessionUser = userWithoutPassword as User;
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser: (): User | null => {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  }
};
