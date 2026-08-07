import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, loginWithGoogle, logoutUser, fetchUserBookings, saveUserBooking, testFirestoreConnection } from '../lib/firebase';
import { Booking } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => Promise<User | undefined>;
  logout: () => Promise<void>;
  userBookings: Booking[];
  syncBooking: (booking: Booking) => Promise<void>;
  refreshBookings: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => undefined,
  logout: async () => {},
  userBookings: [],
  syncBooking: async () => {},
  refreshBookings: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [userBookings, setUserBookings] = useState<Booking[]>([]);

  useEffect(() => {
    testFirestoreConnection();

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const bookings = await fetchUserBookings(currentUser.uid);
          if (bookings) {
            setUserBookings(bookings);
          }
        } catch (err) {
          console.error('Failed to load user bookings:', err);
        }
      } else {
        setUserBookings([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const refreshBookings = async () => {
    if (!user) return;
    try {
      const bookings = await fetchUserBookings(user.uid);
      if (bookings) {
        setUserBookings(bookings);
      }
    } catch (err) {
      console.error('Failed to refresh bookings:', err);
    }
  };

  const login = async () => {
    const loggedInUser = await loginWithGoogle();
    return loggedInUser;
  };

  const logout = async () => {
    await logoutUser();
    setUserBookings([]);
  };

  const syncBooking = async (booking: Booking) => {
    if (user) {
      try {
        await saveUserBooking(user.uid, booking);
        await refreshBookings();
      } catch (err) {
        console.error('Failed to save booking to Firestore:', err);
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, userBookings, syncBooking, refreshBookings }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
