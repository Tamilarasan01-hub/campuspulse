import React, { createContext, useState } from 'react';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [userPreferences, setUserPreferences] = useState({});
  const [userStats, setUserStats] = useState({});

  // TODO: Implement user context logic

  return (
    <UserContext.Provider value={{ userPreferences, userStats }}>
      {children}
    </UserContext.Provider>
  );
}