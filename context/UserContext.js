import React, { createContext, useEffect, useState } from 'react';

export const UserContext = createContext();

const defaultUser = {
  email: '',
  skills: ['React', 'JavaScript'],
  interests: ['AI', 'Web Development'],
  connections: [],
};

export const UserProvider = ({ children, initialUser }) => {
  const [user, setUser] = useState({
    ...defaultUser,
    ...(initialUser || {}),
  });

  useEffect(() => {
    if (initialUser) {
      setUser((prev) => ({ ...prev, ...initialUser }));
    }
  }, [initialUser]);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};