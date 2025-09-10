import { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [applicationData, setApplicationData] = useState({});

  return (
    <AppContext.Provider value={{ user, setUser, applicationData, setApplicationData }}>
      {children}
    </AppContext.Provider>
  );
};
