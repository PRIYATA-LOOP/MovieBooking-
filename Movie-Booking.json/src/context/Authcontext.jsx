import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../config/Firebase";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(undefined);
  const [userRole, setUserRole] = useState("user");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u || null);
      if (u) {
        try {
          const userSnap = await getDoc(doc(db, "users", u.uid));
          setUserRole(userSnap.exists() ? userSnap.data().role || "user" : "user");
        } catch {
          setUserRole("user");
        }
      } else {
        setUserRole("user");
      }
    });
    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider value={{ user, userRole }}>
      {children}
    </AuthContext.Provider>
  );
};
