import { createContext, useContext, useState } from "react";

const AuthStateContext = createContext({
  user: null,
  setUser: () => {},
});

const getStoredUser = () => {
  try {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    // Abaikan user lama yang tidak punya role/permission
    if (storedUser?.role && Array.isArray(storedUser?.permission)) {
      return storedUser;
    }
  } catch {
    // localStorage berisi JSON yang tidak valid
  }

  localStorage.removeItem("user");
  return null;
};

export const AuthProvider = ({ children }) => {
  const [user, _setUser] = useState(getStoredUser);

  const setUser = (user) => {
    _setUser(user);

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  };

  return (
    <AuthStateContext.Provider value={{ user, setUser }}>
      {children}
    </AuthStateContext.Provider>
  );
};

export const useAuthStateContext = () => useContext(AuthStateContext);
