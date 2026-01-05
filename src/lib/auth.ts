// Simple authentication system for Source1 Solutions
// In production, this would use a real authentication service

import { User, UserRole } from './types';

// Mock users for demo
const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'admin@source1.pro',
    name: 'Admin User',
    role: 'admin',
    phone: '702-954-0083',
    createdAt: new Date(),
  },
  {
    id: '2',
    email: 'employee@source1.pro',
    name: 'John Employee',
    role: 'employee',
    phone: '702-555-0001',
    createdAt: new Date(),
  },
  {
    id: '3',
    email: 'contractor@example.com',
    name: 'Mike Contractor',
    role: 'contractor',
    phone: '702-555-0002',
    createdAt: new Date(),
  },
];

export function login(email: string, password: string): User | null {
  // In production, this would validate against a real database
  const user = MOCK_USERS.find(u => u.email === email);
  
  if (user && password === 'demo123') {
    return user;
  }
  
  return null;
}

export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  
  const userStr = localStorage.getItem('currentUser');
  if (!userStr) return null;
  
  return JSON.parse(userStr);
}

export function setCurrentUser(user: User | null): void {
  if (typeof window === 'undefined') return;
  
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('currentUser');
  }
}

export function logout(): void {
  setCurrentUser(null);
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}

export function hasRole(role: UserRole): boolean {
  const user = getCurrentUser();
  return user?.role === role;
}

export function isAdmin(): boolean {
  return hasRole('admin');
}
