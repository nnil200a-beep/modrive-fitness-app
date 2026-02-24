import React, { createContext, useState, useMemo } from 'react';
import { signIn as authSignIn, signUp as authSignUp, signOut as authSignOut } from '../services/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [goal, setGoal] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const signIn = async (email, password) => {
    setIsLoading(true);
    try {
      const user = await authSignIn(email, password);
      setUser(user);
    } catch (e) {
      console.error(e);
      alert(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email, password) => {
    setIsLoading(true);
    try {
      const user = await authSignUp(email, password);
      setUser(user);
    } catch (e) {
      console.error(e);
      alert(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await authSignOut();
      setUser(null);
      setGoal(null);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const authContext = useMemo(() => ({
    signIn,
    signUp,
    signOut,
    user,
    goal,
    setGoal,
    isLoading
  }), [user, goal, isLoading]);

  return (
    <AuthContext.Provider value={authContext}>
      {children}
    </AuthContext.Provider>
  );
};
