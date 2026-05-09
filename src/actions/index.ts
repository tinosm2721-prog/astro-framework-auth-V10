// src/actions/index.ts
import { loginUser } from './auth/login.action';
import { logout } from './auth/logout.action';
import { loginWithGoogle } from './auth/login-google.action';
import { registerUser } from './auth/register.action';

export const server = {
  loginUser,
  logout,
  loginWithGoogle,
  registerUser,
};
